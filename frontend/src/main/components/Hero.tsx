import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

function Hero() {
  return (
    <Box sx={{ bgcolor: '#e0f2fe', borderBottom: '1px solid #bae6fd' }}>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Typography variant="h3" fontWeight={800} gutterBottom>
          Электронный каталог книг
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 900 }}>
          Full-stack приложение по предметной области каталога книг: данные загружаются из SQLite через Flask API, на клиенте используются React, TypeScript, MUI, Redux и Drag and Drop.
        </Typography>
      </Container>
    </Box>
  );
}

export default Hero;
