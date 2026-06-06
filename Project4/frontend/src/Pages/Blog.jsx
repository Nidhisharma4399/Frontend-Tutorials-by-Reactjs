import React from 'react';
import { Box, Typography, Paper } from '@mui/material';

export default function Blog() {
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
          bgcolor: '#f49c0dff',
        }}
      >
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Blog
        </Typography>
        <Typography variant="body1" sx={{ fontSize: '1.1rem', color: '#444' }}>
          Welcome to our blog section! Here you’ll find updates, articles, and insights on the latest trends, tech tips, and project highlights. Stay informed and inspired!
        </Typography>
      </Paper>
    </Box>
  );
}
