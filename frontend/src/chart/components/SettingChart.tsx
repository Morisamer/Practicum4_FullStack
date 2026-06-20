import * as React from 'react';
import Checkbox from '@mui/material/Checkbox';
import Divider from '@mui/material/Divider';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Stack from '@mui/material/Stack';

export type SeriesState = {
  max_rating: boolean;
  avg_rating: boolean;
  min_rating: boolean;
};

type SettingChartProps = {
  series: SeriesState;
  setSeries: React.Dispatch<React.SetStateAction<SeriesState>>;
  isBar: boolean;
  setIsBar: React.Dispatch<React.SetStateAction<boolean>>;
};

function SettingChart({ series, setSeries, isBar, setIsBar }: SettingChartProps) {
  const handleSeriesChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSeries({ ...series, [event.target.name]: event.target.checked });
  };

  const handleChartTypeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsBar(event.target.value === 'bar');
  };

  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      justifyContent="center"
      divider={<Divider orientation="vertical" flexItem />}
      spacing={3}
      sx={{ my: 2 }}
    >
      <FormControl>
        <FormLabel>Тип диаграммы</FormLabel>
        <RadioGroup name="chart-type" value={isBar ? 'bar' : 'line'} onChange={handleChartTypeChange}>
          <FormControlLabel value="bar" control={<Radio />} label="Гистограмма" />
          <FormControlLabel value="line" control={<Radio />} label="Линейная" />
        </RadioGroup>
      </FormControl>
      <FormControl>
        <FormLabel>На диаграмме показать</FormLabel>
        <FormControlLabel control={<Checkbox checked={series.max_rating} onChange={handleSeriesChange} name="max_rating" />} label="максимальный рейтинг" />
        <FormControlLabel control={<Checkbox checked={series.avg_rating} onChange={handleSeriesChange} name="avg_rating" />} label="средний рейтинг" />
        <FormControlLabel control={<Checkbox checked={series.min_rating} onChange={handleSeriesChange} name="min_rating" />} label="минимальный рейтинг" />
      </FormControl>
    </Stack>
  );
}

export default SettingChart;
