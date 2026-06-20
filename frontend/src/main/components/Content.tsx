import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router-dom';
import { Book } from '../../types';
import { getBookImage } from '../../bookImages';

type ContentProps = {
  books: Book[];
};

function Content({ books }: ContentProps) {
  return (
    <Container maxWidth="xl" sx={{ pb: 5 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 3 }}>
        {books.slice(0, 2).map((book) => (
          <Card key={book.book_id} variant="outlined" sx={{ borderRadius: 4, overflow: 'hidden' }}>
            <CardMedia component="img" height="210" image={getBookImage(book.image_code)} alt={book.title} sx={{ objectFit: 'contain', bgcolor: '#e0f2fe', p: 3 }} />
            <CardContent>
              <Typography variant="h5" align="center" fontWeight={700} gutterBottom>{book.title}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Автор: {book.authors}. Год публикации: {book.publication_year}. Средний рейтинг: {book.average_rating}.
              </Typography>
              <Button component={RouterLink} to={`/books/${book.book_id}`} variant="contained">Подробнее</Button>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  );
}

export default Content;
