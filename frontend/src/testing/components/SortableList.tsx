import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable';
import List from '@mui/material/List';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { setList } from '../features/quizSlice';
import { SortableItem } from './SortableItem';

type SortableListProps = {
  id: number;
};

function SortableList({ id }: SortableListProps) {
  const dispatch = useDispatch();
  const draggedItems = useSelector((state: RootState) => state.quiz.lists[id]) || [];

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = draggedItems.indexOf(String(active.id));
    const newIndex = draggedItems.indexOf(String(over.id));
    if (oldIndex < 0 || newIndex < 0) return;
    dispatch(setList({ id, items: arrayMove(draggedItems, oldIndex, newIndex) }));
  };

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={draggedItems} strategy={verticalListSortingStrategy}>
        <List>
          {draggedItems.map((item) => <SortableItem key={item} item={item} />)}
        </List>
      </SortableContext>
    </DndContext>
  );
}

export default SortableList;
