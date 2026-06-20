import Container from '@mui/material/Container';
import { DataGrid, GridColDef, GridRowsProp } from '@mui/x-data-grid';
import { ruRU } from '@mui/x-data-grid/locales';
import { GroupRow } from '../../types';

type GroupGridProps = {
  data: GroupRow[];
};

function GroupGrid({ data }: GroupGridProps) {
  const rows: GridRowsProp = data;
  const columns: GridColDef[] = [
    { field: 'group', headerName: 'Группа', flex: 1, minWidth: 220 },
    { field: 'count', headerName: 'Количество книг', type: 'number', width: 170 },
    { field: 'min_rating', headerName: 'Минимальный рейтинг', type: 'number', width: 190 },
    { field: 'avg_rating', headerName: 'Средний рейтинг', type: 'number', width: 170 },
    { field: 'max_rating', headerName: 'Максимальный рейтинг', type: 'number', width: 200 },
  ];

  return (
    <Container maxWidth="lg" sx={{ height: 470, mt: 3 }}>
      <DataGrid
        rows={rows}
        columns={columns}
        showToolbar
        pageSizeOptions={[5, 10, 25]}
        initialState={{ pagination: { paginationModel: { pageSize: 10, page: 0 } } }}
        localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
      />
    </Container>
  );
}

export default GroupGrid;
