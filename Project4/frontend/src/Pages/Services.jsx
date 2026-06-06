import React from 'react';
import { Box, Typography, Paper, List, ListItem, ListItemText } from '@mui/material';

export default function Services() {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
        p: 1,
      }}
    >
      <Paper
        elevation={4}
        sx={{
          Width: 400,
          p: 1,
          borderRadius: 1,
          textAlign: 'center',
          bgcolor: '#0d7886ff',
        }}
      >
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Our Services
        </Typography>
        <Typography variant="body1" sx={{ mb: 2, fontSize: '1.1rem', color: '#444' }}>
          We offer a wide range of high-quality services tailored to meet your needs:
        </Typography>
        <List dense>
          <ListItem>
            <ListItemText primary="✔️ Web Development" />
          </ListItem>
          <ListItem>
            <ListItemText primary="✔️ Mobile App Development" />
          </ListItem>
          <ListItem>
            <ListItemText primary="✔️ UI/UX Design" />
          </ListItem>
          <ListItem>
            <ListItemText primary="✔️ SEO Optimization" />
          </ListItem>
          <ListItem>
            <ListItemText primary="✔️ Cloud Integration" />
          </ListItem>
        </List>
      </Paper>
    </Box>
  );
}
