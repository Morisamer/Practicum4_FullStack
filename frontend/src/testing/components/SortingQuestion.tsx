import SortableList from './SortableList';

type SortingQuestionProps = {
  id: number;
};

function SortingQuestion({ id }: SortingQuestionProps) {
  return <SortableList id={id} />;
}

export default SortingQuestion;
