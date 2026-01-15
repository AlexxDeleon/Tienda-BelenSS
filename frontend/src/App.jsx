/**
 * ============================================
 * APP.JSX - COMPONENTE PRINCIPAL
 * ============================================
 * 
 * Este es el corazón de la aplicación.
 * Controla:
 * - Autenticación del usuario (verifica JWT)
 * - Rutas principales (Login vs Dashboard)
 * - Tema de Material-UI
 * - Estructura general de la app
 * 
 * FLUJO:
 * 1. Al cargar, decodifica el token JWT de localStorage
 * 2. Si NO hay token → Muestra pantalla de Login
 * 3. Si SÍ hay token → Muestra Navbar + Tabla de Productos + Footer
 */

import { useState, useEffect } from 'react'
import { CssBaseline, Box } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import ProductosTable from './components/productosTable.jsx';
import Login from './components/Login';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './styles.css';

/**
 * CONFIGURACIÓN DEL TEMA
 * Define colores, estilos globales de Material-UI
 */
const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#3646da' },
    background: { default: 'linear-gradient(135deg,#6dd5fa 0%,#2980b9 100%)' },
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 10, textTransform: 'none' } } },
  },
});

function App() {
  // Estado del usuario autenticado
  const [user, setUser] = useState(null);

  /**
   * useEffect - DECODIFICAR JWT AL CARGAR
   * 
   * Este efecto se ejecuta UNA SOLA VEZ al montar el componente.
   * Busca el token JWT en localStorage y extrae datos del usuario:
   * - id, email, nombre
   * 
   * Un JWT tiene 3 partes: header.payload.signature
   * La función atob() decodifica Base64 para leer el payload.
   */
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      try {
        // Extrae la segunda parte del JWT (payload) y la decodifica
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUser({ id: payload.id, email: payload.email, nombre: payload.nombre });
      } catch (e) {
        console.error('Error decodificando token:', e);
        localStorage.removeItem('auth_token');
      }
    }
  }, []);

  /**
   * PANTALLA DE LOGIN
   * Se muestra si NO hay token en localStorage
   */
  if (!localStorage.getItem('auth_token')) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box sx={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #c3e7ff 0%, #a8d8ff 100%)',
          alignItems: 'center',
          justifyContent: 'center',
          p: 2,
        }}>
          {/* Componente Login - pasa setUser para actualizar estado */}
          <Login onLogin={(u) => setUser(u)} />
        </Box>
      </ThemeProvider>
    );
  }

  /**
   * PANTALLA PRINCIPAL (Dashboard)
   * Se muestra si el usuario está autenticado (tiene token)
   */
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
        {/* Barra de navegación superior con datos del usuario */}
        <Navbar user={user} onLogout={() => { setUser(null); window.location.href = '/'; }} />
        
        {/* Contenido principal */}
        <Box component="main" sx={{ flex: 1, py: 3, px: 2 }}>
          <Box sx={{ maxWidth: 980, mx: 'auto' }}>
            <h1 className="app-title">Tienda Belén</h1>
            {/* Tabla de productos con CRUD completo */}
            <ProductosTable />
          </Box>
        </Box>
        
        {/* Pie de página con derechos reservados */}
        <Footer />
      </Box>
    </ThemeProvider>
  );
}

export default App;
