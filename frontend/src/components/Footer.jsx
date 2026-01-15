import { Box, Typography, Container } from '@mui/material';
import CopyrightIcon from '@mui/icons-material/Copyright';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
        color: '#fff',
        py: 3,
        mt: 'auto',
        borderTop: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
          <CopyrightIcon sx={{ fontSize: '1.2rem' }} />
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            2026 Tienda Belén. Todos los derechos reservados.
          </Typography>
        </Box>
        <Typography
          variant="caption"
          sx={{
            display: 'block',
            textAlign: 'center',
            mt: 1,
            opacity: 0.8,
          }}
        >
          Gestión de Inventario y Productos
        </Typography>
      </Container>
    </Box>
  );
}
