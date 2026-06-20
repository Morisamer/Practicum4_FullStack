import * as React from 'react';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { ruRU } from '@mui/x-data-grid/locales';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { createBook, deleteBook, fetchBooks, updateBook } from '../api';
import { Book } from '../types';

type FormState = {
  book_id?: number;
  goodreads_book_id: string;
  isbn: string;
  title: string;
  authors: string;
  publication_year: string;
  average_rating: string;
  tag: string;
};

const emptyForm: FormState = {
  goodreads_book_id: '',
  isbn: '',
  title: '',
  authors: '',
  publication_year: '',
  average_rating: '',
  tag: '',
};

function toForm(book: Book): FormState {
  return {
    book_id: book.book_id,
    goodreads_book_id: String(book.goodreads_book_id),
    isbn: book.isbn,
    title: book.title,
    authors: book.authors,
    publication_year: String(book.publication_year),
    average_rating: String(book.average_rating),
    tag: book.tag,
  };
}

function toPayload(form: FormState) {
  return {
    goodreads_book_id: Number(form.goodreads_book_id) || undefined,
    isbn: form.isbn,
    title: form.title,
    authors: form.authors,
    publication_year: Number(form.publication_year),
    average_rating: Number(form.average_rating),
    tag: form.tag,
  };
}

function CrudPage() {
  const [books, setBooks] = React.useState<Book[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [open, setOpen] = React.useState(false);
  const [form, setForm] = React.useState<FormState>(emptyForm);

  const loadBooks = React.useCallback(() => {
    setLoading(true);
    fetchBooks()
      .then(setBooks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  React.useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  const handleCreate = () => {
    setForm(emptyForm);
    setOpen(true);
  };

  const handleEdit = (book: Book) => {
    setForm(toForm(book));
    setOpen(true);
  };

  const handleDelete = async (book: Book) => {
    if (!window.confirm(`Удалить книгу «${book.title}»?`)) return;
    try {
      await deleteBook(book.book_id);
      loadBooks();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSubmit = async () => {
    try {
      const payload = toPayload(form);
      if (form.book_id) {
        await updateBook(form.book_id, payload);
      } else {
        await createBook(payload);
      }
      setOpen(false);
      loadBooks();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleField = (field: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [field]: event.target.value });
  };

  const columns: GridColDef[] = [
    { field: 'book_id', headerName: 'ID', width: 80 },
    { field: 'title', headerName: 'Название', flex: 1.3, minWidth: 220 },
    { field: 'authors', headerName: 'Автор', flex: 1, minWidth: 180 },
    { field: 'publication_year', headerName: 'Год', type: 'number', width: 100 },
    { field: 'average_rating', headerName: 'Рейтинг', type: 'number', width: 110 },
    { field: 'tag', headerName: 'Тег', width: 150 },
    {
      field: 'actions',
      headerName: 'Действия',
      width: 140,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <IconButton aria-label="Редактировать" onClick={() => handleEdit(params.row as Book)}>
            <EditIcon />
          </IconButton>
          <IconButton aria-label="Удалить" color="error" onClick={() => handleDelete(params.row as Book)}>
            <DeleteIcon />
          </IconButton>
        </Stack>
      ),
    },
  ];

  return (
    <div>
      <Navbar active="5" />
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, mb: 2 }}>
          <Box>
            <Typography variant="h4" fontWeight={700}>CRUD операции для таблицы Book</Typography>
            <Typography variant="body2" color="text.secondary">
              Создание, чтение, редактирование и удаление записей основной таблицы базы данных через Flask API.
            </Typography>
          </Box>
          <Button variant="contained" startIcon={<AddIcon />} onClick={handleCreate}>Добавить книгу</Button>
        </Box>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Box sx={{ height: 650 }}>
          <DataGrid
            rows={books}
            columns={columns}
            getRowId={(row) => row.book_id}
            loading={loading}
            showToolbar
            pageSizeOptions={[5, 10, 25]}
            initialState={{ pagination: { paginationModel: { pageSize: 10, page: 0 } } }}
            localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
          />
        </Box>
      </Container>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{form.book_id ? 'Редактирование книги' : 'Добавление книги'}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField label="Название" value={form.title} onChange={handleField('title')} required fullWidth />
            <TextField label="Автор" value={form.authors} onChange={handleField('authors')} fullWidth />
            <TextField label="ISBN" value={form.isbn} onChange={handleField('isbn')} fullWidth />
            <TextField label="Goodreads ID" value={form.goodreads_book_id} onChange={handleField('goodreads_book_id')} type="number" fullWidth />
            <TextField label="Год публикации" value={form.publication_year} onChange={handleField('publication_year')} type="number" fullWidth />
            <TextField label="Средний рейтинг" value={form.average_rating} onChange={handleField('average_rating')} type="number" inputProps={{ step: '0.01' }} fullWidth />
            <TextField label="Тег" value={form.tag} onChange={handleField('tag')} fullWidth />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Отмена</Button>
          <Button variant="contained" onClick={handleSubmit}>Сохранить</Button>
        </DialogActions>
      </Dialog>
      <Footer />
    </div>
  );
}

export default CrudPage;
