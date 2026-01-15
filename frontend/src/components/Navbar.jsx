import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Menu,
  MenuItem,
  Avatar,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonIcon from '@mui/icons-material/Person';
import HomeIcon from '@mui/icons-material/Home';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export default function Navbar({ user, onLogout }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    localStorage.removeItem('auth_token');
    onLogout();
  };

  const getInitials = (nombre) => {
    if (!nombre) return 'U';
    return nombre
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const menuItems = [
    { label: 'Inicio', icon: <HomeIcon />, onClick: () => setDrawerOpen(false) },
    { label: 'Perfil', icon: <PersonIcon />, onClick: () => setDrawerOpen(false) },
  ];

  return (
    <>
      <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)' }}>
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
          {/* Logo / Título */}
          <Typography variant="h6" sx={{ fontWeight: 700, flex: 1 }}>
            🛒 Tienda Belén
          </Typography>

          {/* Desktop View */}
          {!isMobile && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography variant="body2" sx={{ color: '#fff' }}>
                Bienvenido, <strong>{user?.nombre || 'Usuario'}</strong>
              </Typography>
              <Button
                onClick={handleMenuOpen}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  textTransform: 'none',
                  color: '#fff',
                  '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' },
                }}
              >
                <Avatar
                  sx={{
                    width: 36,
                    height: 36,
                    backgroundColor: '#ff6b6b',
                    fontSize: '0.875rem',
                    fontWeight: 700,
                  }}
                >
                  {getInitials(user?.nombre)}
                </Avatar>
              </Button>
            </Box>
          )}

          {/* Mobile View */}
          {isMobile && (
            <IconButton
              color="inherit"
              onClick={() => setDrawerOpen(true)}
              sx={{ p: 0 }}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Menu Desktop */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuItem disabled>
          <PersonIcon sx={{ mr: 1 }} />
          {user?.nombre || 'Usuario'}
        </MenuItem>
        <MenuItem disabled divider>
          <Typography variant="caption" color="textSecondary">
            {user?.email}
          </Typography>
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <LogoutIcon sx={{ mr: 1, color: '#ff6b6b' }} />
          <Typography sx={{ color: '#ff6b6b' }}>Cerrar sesión</Typography>
        </MenuItem>
      </Menu>

      {/* Drawer Mobile */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{
          '& .MuiDrawer-paper': {
            width: 280,
            backgroundColor: '#fafafa',
          },
        }}
      >
        <Box
          sx={{
            p: 2,
            backgroundColor: '#1976d2',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Avatar
            sx={{
              width: 48,
              height: 48,
              backgroundColor: '#ff6b6b',
              fontWeight: 700,
            }}
          >
            {getInitials(user?.nombre)}
          </Avatar>
          <Box>
            <Typography variant="body1" sx={{ fontWeight: 700 }}>
              {user?.nombre || 'Usuario'}
            </Typography>
            <Typography variant="caption">{user?.email}</Typography>
          </Box>
        </Box>

        <List sx={{ p: 0 }}>
          {menuItems.map((item, index) => (
            <ListItem button key={index} onClick={item.onClick}>
              <ListItemIcon sx={{ minWidth: 40, color: '#1976d2' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItem>
          ))}
          <ListItem
            button
            onClick={handleLogout}
            sx={{ borderTop: '1px solid #e0e0e0', color: '#ff6b6b' }}
          >
            <ListItemIcon sx={{ minWidth: 40, color: '#ff6b6b' }}>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Cerrar sesión" />
          </ListItem>
        </List>
      </Drawer>
    </>
  );
}
