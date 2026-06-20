import * as React from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { fetchBook } from '../api';
import { Book } from '../types';
import { getBookImage } from '../bookImages';

function BookPage() {
  const { id } = useParams();
  const [book, setBook] = React.useState<Book | null>(null);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    if (!id) return;
    fetchBook(id).then(setBook).catch((err) => setError(err.message));
  }, [id]);

  return (
    <div>
      <Navbar active="1" />
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Breadcrumbs sx={{ mb: 3 }}>
          <Link component={RouterLink} to="/" underline="hover">Главная</Link>
          <Typography color="text.primary">Карточка книги</Typography>
        </Breadcrumbs>
        {error && <Alert severity="error">Ошибка загрузки: {error}</Alert>}
        {book && (
          <Card variant="outlined" sx={{ borderRadius: 4 }}>
            <CardMedia component="img" image={getBookImage(book.image_code)} alt={book.title} sx={{ height: 300, objectFit: 'contain', bgcolor: '#f8fafc', p: 4 }} />
            <CardContent>
              <Typography variant="h4" align="center" fontWeight={800} gutterBottom>{book.title}</Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 2, mb: 2 }}>
                <Typography><b>Автор:</b> {book.authors}</Typography>
                <Typography><b>Год публикации:</b> {book.publication_year}</Typography>
                <Typography><b>ISBN:</b> {book.isbn}</Typography>
                <Typography><b>Тег:</b> {book.tag}</Typography>
                <Typography><b>Средний рейтинг:</b> {book.average_rating}</Typography>
                <Typography><b>Оценок в базе:</b> {book.ratings_count}</Typography>
              </Box>
              {book.description.map((paragraph, index) => (
                <Typography key={index} paragraph>{paragraph}</Typography>
              ))}
              <Button component={RouterLink} to="/list" variant="contained">К таблице книг</Button>
            </CardContent>
          </Card>
        )}
      </Container>
      <Footer />
    </div>
  );
}

export default BookPage;
