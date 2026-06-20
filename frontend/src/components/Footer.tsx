import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function Footer() {
  return (
    <Box component="footer" sx={{ mt: 5, py: 3, bgcolor: '#e2e8f0', textAlign: 'center' }}>
      <Typography variant="body2" color="text.secondary">
        Практическое задание 3 · React · TypeScript · MUI · Redux · Предметная область «Каталог книг»
      </Typography>
    </Box>
  );
}

export default Footer;
