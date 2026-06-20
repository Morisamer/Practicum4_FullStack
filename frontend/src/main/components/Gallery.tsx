import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router-dom';
import { Book } from '../../types';
import { getBookImage } from '../../bookImages';

type GalleryProps = {
  books: Book[];
  error?: string;
};

function Gallery({ books, error }: GalleryProps) {
  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 2 }}>
        Галерея книг
      </Typography>
      {error && <Alert severity="error">Не удалось получить данные из backend: {error}</Alert>}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 2 }}>
        {books.map((book) => (
          <Card key={book.book_id} variant="outlined">
            <CardActionArea component={RouterLink} to={`/books/${book.book_id}`}>
              <CardMedia component="img" height="160" image={getBookImage(book.image_code)} alt={book.title} sx={{ objectFit: 'contain', bgcolor: '#f8fafc', p: 2 }} />
              <CardContent>
                <Typography variant="subtitle1" fontWeight={700} noWrap>{book.title}</Typography>
                <Typography variant="body2" color="text.secondary" noWrap>{book.authors}</Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </Container>
  );
}

export default Gallery;
