import * as React from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import Typography from '@mui/material/Typography';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GroupGrid from './components/GroupGrid';
import GroupChart from './components/GroupChart';
import { fetchGroupedData } from '../api';
import { GroupRow } from '../types';

type GroupKey = 'tag' | 'author' | 'year';

function Chart() {
  const [group, setGroup] = React.useState<GroupKey>('tag');
  const [groupData, setGroupData] = React.useState<GroupRow[]>([]);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    setError('');
    fetchGroupedData(group).then(setGroupData).catch((err) => setError(err.message));
  }, [group]);

  const handleChange = (event: SelectChangeEvent) => {
    setGroup(event.target.value as GroupKey);
  };

  return (
    <div>
      <Navbar active="3" />
      <Box sx={{ py: 3 }}>
        <Typography variant="h4" align="center" fontWeight={700} gutterBottom>
          Графики по сгруппированным данным
        </Typography>
        <Box sx={{ width: 260, mx: 'auto', mb: 3 }}>
          <FormControl fullWidth>
            <InputLabel>Группировать по</InputLabel>
            <Select id="select-group" value={group} label="Группировать по" onChange={handleChange}>
              <MenuItem value="tag">Тегу</MenuItem>
              <MenuItem value="author">Автору</MenuItem>
              <MenuItem value="year">Году публикации</MenuItem>
            </Select>
          </FormControl>
        </Box>
        {error && <Alert severity="error" sx={{ mx: 'auto', maxWidth: 900 }}>Ошибка загрузки: {error}</Alert>}
        <GroupChart data={groupData} />
        <GroupGrid data={groupData} />
      </Box>
      <Footer />
    </div>
  );
}

export default Chart;
