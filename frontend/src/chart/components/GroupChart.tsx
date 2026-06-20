import * as React from 'react';
import Container from '@mui/material/Container';
import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts/LineChart';
import { GroupRow } from '../../types';
import SettingChart, { SeriesState } from './SettingChart';

type GroupChartProps = {
  data: GroupRow[];
};

const labels: Record<keyof SeriesState, string> = {
  max_rating: 'Максимальный рейтинг',
  avg_rating: 'Средний рейтинг',
  min_rating: 'Минимальный рейтинг',
};

function GroupChart({ data }: GroupChartProps) {
  const [series, setSeries] = React.useState<SeriesState>({ max_rating: true, avg_rating: false, min_rating: false });
  const [isBar, setIsBar] = React.useState(true);

  const seriesY = Object.entries(series)
    .filter((item) => item[1])
    .map((item) => ({ dataKey: item[0], label: labels[item[0] as keyof SeriesState] }));

  const chartSetting = {
    yAxis: [{ label: 'Рейтинг' }],
    height: 430,
  };

  return (
    <Container maxWidth="lg">
      <SettingChart series={series} setSeries={setSeries} isBar={isBar} setIsBar={setIsBar} />
      {isBar ? (
        <BarChart
          dataset={data}
          xAxis={[{ scaleType: 'band', dataKey: 'group' }]}
          series={seriesY}
          barLabel={seriesY.length === 1 ? 'value' : undefined}
          slotProps={{ legend: { position: { vertical: 'bottom', horizontal: 'center' } } }}
          {...chartSetting}
        />
      ) : (
        <LineChart
          dataset={data}
          xAxis={[{ scaleType: 'band', dataKey: 'group' }]}
          series={seriesY}
          slotProps={{ legend: { position: { vertical: 'bottom', horizontal: 'center' } } }}
          {...chartSetting}
        />
      )}
    </Container>
  );
}

export default GroupChart;
