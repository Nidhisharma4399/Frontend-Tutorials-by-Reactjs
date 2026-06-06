import React from 'react';
import { Box, Typography, Paper } from '@mui/material';

export default function Home() {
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
          bgcolor: '#ea9712ff',
        }}
      >
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Welcome Home
        </Typography>
        <Typography variant="body1" sx={{ fontSize: '1.1rem', color: '#444' }}>
          This is your main hub. Explore features, navigate through pages, or jump right into your tasks.
          We’re glad you’re here!
        </Typography>
      </Paper>
    </Box>
  );
}
