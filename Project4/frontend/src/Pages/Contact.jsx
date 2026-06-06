import React from 'react';
import { Box, Typography, Paper } from '@mui/material';

export default function Contact() {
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
          bgcolor: '#09d4efff',
        }}
      >
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Contact 
        </Typography>
        <Typography variant="body1" sx={{ fontSize: '1.1rem', color: '#444' }}>
          We'd love to hear from you! Whether you have a question about features, pricing, or anything else,
          our team is ready to answer all your questions. Reach out to us today.
        </Typography>
      </Paper>
    </Box>
  );
}
