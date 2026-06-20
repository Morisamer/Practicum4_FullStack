import Grid from '@mui/material/Grid';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import { Task } from '../../types';
import SortableList from './SortableList';

type MatchingQuestionProps = {
  id: number;
  tasks: Task[];
};

function MatchingQuestion({ id, tasks }: MatchingQuestionProps) {
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, md: 6 }}>
        <List>
          {tasks.map((item, index) => (
            <ListItem key={index}>
              <ListItemButton sx={{ border: '1px solid gray', borderRadius: '5px', textAlign: 'right', bgcolor: '#f8fafc' }}>
                <ListItemText primary={item.question} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <SortableList id={id} />
      </Grid>
    </Grid>
  );
}

export default MatchingQuestion;
