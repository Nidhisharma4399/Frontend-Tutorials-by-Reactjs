import React from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

export default function NoPage() {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <Box
      sx={{
        minHeight: '535px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        bgcolor: '#713549ff',
        p: 2,
      }}
    >
      <Paper
        elevation={4}
        sx={{
          p: 4,
          textAlign: 'center',
          borderRadius: 3,
          maxWidth: 500,
        }}
      >
        <ErrorOutlineIcon sx={{ fontSize: 60, color: '#e91e63', mb: 2 }} />
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          404 - Page Not Found
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Oops! The page you're looking for doesn't exist.
        </Typography>
        <Button variant="contained" color="primary" onClick={handleGoHome}>
          Go to Home
        </Button>
      </Paper>
    </Box>
  );
}
