import React from 'react';
import { AppBar, Toolbar,Box, Button,TextField,InputAdornment,IconButton, useTheme, useMediaQuery, Drawer, List, ListItem,ListItemText, Divider} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import RoomIcon from '@mui/icons-material/Room';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import TranslateIcon from '@mui/icons-material/Translate';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import MenuIcon from '@mui/icons-material/Menu';
import { Outlet } from 'react-router-dom';

export default function JDHeader() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  return (
    <>
      <AppBar position="static" sx={{ backgroundColor: '#fff', color: '#000', }}>
        <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>

          {/* Left: Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {isMobile && (
              <IconButton onClick={toggleDrawer(true)} size="large">
                <MenuIcon />
              </IconButton>
            )}
            <img
              src="https://akam.cdn.jdmagicbox.com/images/icontent/jdrwd/jdlogosvg.svg"
              alt="Justdial"
              height="32"
            />
          </Box>

          {/* Center: Search bar */}
          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flex: 1, mx: 4 }}>
              <TextField
                variant="outlined"
                size="small"
                placeholder="Neemuch"
                sx={{ width: '150px' }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <RoomIcon fontSize="small" />
                    </InputAdornment>
                  )
                }}
              />
              <TextField
                variant="outlined"
                size="small"
                placeholder="Search for Real Estate Agents"
                sx={{ flexGrow: 1 }}
              />
              <IconButton
                sx={{
                  bgcolor: '#ff6b00',
                  color: '#fff',
                  p: 1.5,
                  '&:hover': { bgcolor: '#ff6b00' }
                }}
              >
                <SearchIcon />
              </IconButton>
            </Box>
          )}

          {/* Right: Buttons */}
          {!isMobile ? (
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <Button
                size="small"
                endIcon={<ArrowDropDownIcon />}
                sx={{ color: 'blue', textTransform: 'none' }}
              >
                <TranslateIcon fontSize="small" /> EN
              </Button>
              <Button size="small" sx={{ color: 'black', textTransform: 'none' }}>We are Hiring</Button>
              <Button size="small" sx={{ color: 'black', textTransform: 'none' }}>Investor Relations</Button>
              <Button size="small" sx={{ color: 'black', textTransform: 'none' }}>Advertise</Button>
              <Button
                variant="contained"
                size="small"
                sx={{ textTransform: 'none', fontWeight: 500 }}
              >
                <AccountCircleIcon fontSize="small" /> Sign-Up / Log-In
              </Button>
            </Box>
          ) : (
            <IconButton onClick={toggleDrawer(true)}>
              <AccountCircleIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Drawer for Mobile */}
      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
          <List>
            <ListItem>
              <TextField
                fullWidth
                size="small"
                placeholder="Location"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <RoomIcon fontSize="small" />
                    </InputAdornment>
                  )
                }}
              />
            </ListItem>
            <ListItem>
              <TextField fullWidth size="small" placeholder="Search services" />
              <IconButton sx={{ ml: 1, bgcolor: '#ff6b00', color: '#fff' }}>
                <SearchIcon />
              </IconButton>
            </ListItem>
          </List>
          <Divider />
          <List>
            {['We are Hiring', 'Investor Relations', 'Advertise'].map((text) => (
              <ListItem button key={text}>
                <ListItemText primary={text} />
              </ListItem>
            ))}
            <ListItem button>
              <TranslateIcon fontSize="small" sx={{ mr: 1 }} />
              <ListItemText primary="EN" />
            </ListItem>
            <ListItem button>
              <AccountCircleIcon fontSize="small" sx={{ mr: 1 }} />
              <ListItemText primary="Sign-Up / Log-In" />
            </ListItem>
          </List>
        </Box>
      </Drawer>
      <Box  component="main" sx={{minHeight:"400px"}}>Main
        <Outlet/>
      </Box>
    </>
  );
}
