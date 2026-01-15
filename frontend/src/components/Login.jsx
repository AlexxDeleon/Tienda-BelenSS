import { useState } from 'react';
import { Box, TextField, Button, Paper, Typography, Divider, Alert, Container } from '@mui/material';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import EmailIcon from '@mui/icons-material/Email';
import ErrorIcon from '@mui/icons-material/Error';
import LockIcon from '@mui/icons-material/Lock';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { login } from '../services/authService';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validateForm = () => {
    if (!email.trim()) {
      setError('El correo es requerido');
      return false;
    }
    if (!validateEmail(email)) {
      setError('Por favor ingresa un correo válido');
      return false;
    }
    if (!password.trim()) {
      setError('La contraseña es requerida');
      return false;
    }
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return false;
    }
    setError('');
    return true;
  };

  const handle = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setError('');
    try {
      const res = await login({ email, password });
      onLogin(res.user);
    } catch (e) {
      setError(e.message || 'Login falló, intenta nuevamente');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handle();
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
        gap: 4,
        alignItems: 'center',
        py: 4,
      }}>
        {/* Lado izquierdo - Información */}
        <Box sx={{
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          gap: 3,
          color: '#1a3a52',
        }}>
          <Box>
            <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, color: '#0d47a1' }}>
              Tienda Belén
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 300, color: '#1565c0' }}>
              Gestión Inteligente de Inventario
            </Typography>
          </Box>

          <Divider sx={{ backgroundColor: 'rgba(255,255,255,0.2)', my: 2 }} />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {[
              'Controla tu inventario en tiempo real',
              'Gestiona productos con facilidad',
              'Acceso seguro y confiable',
              'Interfaz moderna y responsiva'
            ].map((feature, idx) => (
              <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <CheckCircleIcon sx={{ fontSize: '1.5rem', color: '#0d8659' }} />
                <Typography variant="body1" sx={{ fontWeight: 500, color: '#1a3a52' }}>
                  {feature}
                </Typography>
              </Box>
            ))}
          </Box>

          <Box sx={{
            backgroundColor: 'rgba(13, 71, 161, 0.1)',
            borderRadius: 2,
            p: 3,
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(13, 71, 161, 0.2)',
            mt: 4,
          }}>
            <Typography variant="body2" sx={{ opacity: 0.95, lineHeight: 1.6, color: '#1a3a52' }}>
              <strong>Bienvenido a Tienda Belén</strong> - Tu solución completa para la gestión de inventario. 
              Accede con tus credenciales para comenzar a optimizar tu negocio.
            </Typography>
          </Box>
        </Box>

        {/* Lado derecho - Formulario */}
        <Paper sx={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.98), rgba(255,255,255,0.95))',
          borderRadius: 3,
          padding: 4,
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          border: '1px solid rgba(255,255,255,0.5)',
          backdropFilter: 'blur(10px)',
        }}>
          <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
            {/* Ícono */}
            <Box sx={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #1976d2, #1565c0)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 2,
              boxShadow: '0 8px 20px rgba(25, 118, 210, 0.3)',
            }}>
              <LockOpenIcon sx={{ fontSize: '2.5rem', color: '#fff' }} />
            </Box>

            {/* Título */}
            <Typography variant="h5" sx={{ color: '#1976d2', fontWeight: 700, textAlign: 'center' }}>
              Inicia Sesión
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mb: 1 }}>
              Accede a tu cuenta de Tienda Belén
            </Typography>

            <Divider sx={{ width: '100%', my: 2 }} />

            {/* Error Alert */}
            {error && (
              <Alert
                severity="error"
                icon={<ErrorIcon />}
                sx={{
                  width: '100%',
                  borderRadius: 2,
                  backgroundColor: '#ffebee',
                  color: '#c62828',
                }}
              >
                {error}
              </Alert>
            )}

            {/* Campos */}
            <TextField
              label="Correo Electrónico"
              type="email"
              fullWidth
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              onKeyPress={handleKeyPress}
              disabled={loading}
              InputProps={{
                startAdornment: <EmailIcon sx={{ mr: 1.5, color: '#1976d2' }} />,
              }}
              error={!!error && error.includes('correo')}
              helperText={error.includes('correo') ? error : ''}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  '&:hover fieldset': { borderColor: '#1976d2' },
                },
              }}
            />

            <TextField
              label="Contraseña"
              type="password"
              fullWidth
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              onKeyPress={handleKeyPress}
              disabled={loading}
              InputProps={{
                startAdornment: <LockIcon sx={{ mr: 1.5, color: '#1976d2' }} />,
              }}
              error={!!error && error.includes('contraseña')}
              helperText={error.includes('contraseña') ? error : ''}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  '&:hover fieldset': { borderColor: '#1976d2' },
                },
              }}
            />

            {/* Botón */}
            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={handle}
              disabled={loading || !email || !password}
              startIcon={<LockOpenIcon />}
              sx={{
                mt: 2,
                py: 1.2,
                fontWeight: 700,
                fontSize: '1rem',
                borderRadius: 2,
                background: 'linear-gradient(135deg, #1976d2, #1565c0)',
                boxShadow: '0 8px 16px rgba(25, 118, 210, 0.3)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'linear-gradient(135deg, #1565c0, #0d47a1)',
                  boxShadow: '0 12px 24px rgba(25, 118, 210, 0.4)',
                  transform: 'translateY(-2px)',
                },
                '&:disabled': {
                  opacity: 0.6,
                  boxShadow: 'none',
                  transform: 'none',
                },
              }}
            >
              {loading ? '🔄 Entrando...' : '✨ Entrar a Tienda Belén'}
            </Button>

            {/* Footer */}
            <Typography variant="caption" color="text.secondary" sx={{ mt: 2, textAlign: 'center' }}>
              © 2026 Tienda Belén | Gestión de Inventario Segura y Confiable
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}