import * as React from 'react';
import Alert from '@mui/material/Alert';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { DataGrid, GridColDef, GridRowsProp } from '@mui/x-data-grid';
import { ruRU } from '@mui/x-data-grid/locales';
import { fetchBooks } from '../../api';
import { Book } from '../../types';

function BooksGrid() {
  const [books, setBooks] = React.useState<Book[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    fetchBooks()
      .then(setBooks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const rows: GridRowsProp = books.map((book) => ({
    id: book.book_id,
    book_id: book.book_id,
    goodreads_book_id: book.goodreads_book_id,
    isbn: book.isbn,
    title: book.title,
    authors: book.authors,
    publication_year: book.publication_year,
    average_rating: book.average_rating,
    user_rating_average: book.user_rating_average || '',
    ratings_count: book.ratings_count,
    tag: book.tag,
  }));

  const columns: GridColDef[] = [
    { field: 'book_id', headerName: 'ID книги', width: 90 },
    { field: 'title', headerName: 'Название', flex: 1.4, minWidth: 220 },
    { field: 'authors', headerName: 'Автор', flex: 1, minWidth: 180 },
    { field: 'publication_year', headerName: 'Год', type: 'number', width: 100 },
    { field: 'average_rating', headerName: 'Средний рейтинг', type: 'number', width: 150 },
    { field: 'user_rating_average', headerName: 'Рейтинг пользователей', width: 170 },
    { field: 'ratings_count', headerName: 'Оценок в БД', type: 'number', width: 130 },
    { field: 'tag', headerName: 'Тег', flex: 0.8, minWidth: 140 },
    { field: 'isbn', headerName: 'ISBN', flex: 1, minWidth: 160 },
    { field: 'goodreads_book_id', headerName: 'Goodreads ID', width: 140 },
  ];

  return (
    <Container maxWidth="xl" sx={{ mt: 3, height: 720 }}>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 2 }}>
        Таблица книг
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Данные получаются из базы данных через Flask API. В таблице доступны пагинация, сортировка, фильтрация, управление столбцами и экспорт.
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>Ошибка загрузки: {error}</Alert>}
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        showToolbar
        pageSizeOptions={[5, 10, 25]}
        initialState={{
          pagination: { paginationModel: { pageSize: 10, page: 0 } },
          sorting: { sortModel: [{ field: 'average_rating', sort: 'desc' }] },
        }}
        localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
      />
    </Container>
  );
}

export default BooksGrid;
