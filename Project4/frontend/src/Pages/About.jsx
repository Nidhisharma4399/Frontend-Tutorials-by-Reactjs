import React from 'react';
import { Box, Typography, Paper } from '@mui/material';

export default function About() {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
        p: 3,
      }}
    >
      <Paper
        elevation={4}
        sx={{
          maxWidth: 600,
          p: 4,
          borderRadius: 3,
          textAlign: 'center',
          bgcolor: '#0e47e3ff',
        }}
      >
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          About Us
        </Typography>
        <Typography variant="body1" sx={{ fontSize: '1.1rem', color: '#555' }}>
          We are committed to delivering high-quality services and solutions that meet your business needs. Our team brings innovation, dedication, and expertise to every project we handle.
        </Typography>
      </Paper>
    </Box>
  );
}
