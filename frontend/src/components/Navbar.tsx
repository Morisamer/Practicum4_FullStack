import * as React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

export type NavbarProps = {
  active?: '1' | '2' | '3' | '4' | '5' | '6' | string;
};

const menuItems = [
  { id: '1', title: 'Главная', path: '/' },
  { id: '2', title: 'Таблица', path: '/list' },
  { id: '3', title: 'Графики', path: '/chart' },
  { id: '4', title: 'Тест', path: '/testing' },
  { id: '5', title: 'CRUD', path: '/crud' },
];

function Navbar({ active = '1' }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ width: 290, textAlign: 'center' }}>
      <Typography variant="h6" sx={{ my: 2 }}>Каталог книг</Typography>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.id} disablePadding>
            <ListItemButton component={RouterLink} to={item.path} selected={active === item.id}>
              <ListItemText primary={item.title} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar component="nav" position="static" elevation={0} sx={{ bgcolor: '#4da3df' }}>
        <Toolbar sx={{ minHeight: 56 }}>
          <IconButton
            color="inherit"
            aria-label="открыть меню"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700 }}>
            Каталог книг
          </Typography>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
            {menuItems.map((item) => (
              <Button
                key={item.id}
                component={RouterLink}
                to={item.path}
                variant={active === item.id ? 'contained' : 'text'}
                color="inherit"
                sx={{ bgcolor: active === item.id ? '#1976d2' : 'transparent', whiteSpace: 'nowrap' }}
              >
                {item.title}
              </Button>
            ))}
            <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: 'white', borderRadius: 1, ml: 1, pl: 1 }}>
              <SearchIcon sx={{ color: '#64748b', mr: 1 }} />
              <InputBase placeholder="Поиск по сайту" sx={{ width: 150, color: '#0f172a' }} />
            </Box>
          </Box>
        </Toolbar>
      </AppBar>
      <Box component="nav">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{ display: { xs: 'block', md: 'none' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 290 } }}
        >
          {drawer}
        </Drawer>
      </Box>
    </Box>
  );
}

export default Navbar;
