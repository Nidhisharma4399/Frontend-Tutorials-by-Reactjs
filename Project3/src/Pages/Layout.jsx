import React from 'react';
import { Box, Typography } from '@mui/material';
import LoginForm from '../LOginForm';
import { Outlet } from 'react-router-dom';

function Layout() {
  return (
    <Box
      sx={{
        height: '575px',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'white',
        color: 'white'
      }}
    >
      {/* Header */}
      <Box
        sx={{
          height: '120px',
          width: '100%',
          bgcolor: '#6083efff',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Typography variant="h4">Header</Typography>
      </Box>

      {/* Main Area: Sidebar + Content */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          gap: '5px',
          padding: '6px',
        }}
      >
        {/* Sidebar */}
        <Box
          sx={{
            width: '270px',
            bgcolor: "#60ef71ff",
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography variant="h6">
          
          </Typography>
        </Box>

        {/* Content */}
        <Box
          sx={{
            flex: 1,
            bgcolor: '#f4a3f0ff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography variant="h6">
            <LoginForm />
          </Typography>
             <Outlet />
          {/* This Outlet will render nested routes */}
        </Box>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          height: '70px',
          width: '100%',
          bgcolor: "#6083efff",
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Typography variant="h6">Footer</Typography>
      </Box>
    </Box>
  );
}

export default Layout;
