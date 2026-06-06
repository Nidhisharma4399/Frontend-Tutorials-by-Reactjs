import React, { useState } from 'react';
import '@fontsource/josefin-sans/700.css';
import { Box, TextField, Button, Typography, Paper } from '@mui/material';

export default function LoginForm() { 
  const [formData, setFormData] = useState({ username: '', password: '' }); //

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); //to prevent Page reloading 
    console.log('Form submitted:', formData);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '574px',
        width: '100%',
        backgroundColor:'#e4e4cdff',
      }}
    >
      <Paper
        elevation={6}
        sx={{
          pt: 5,
          p:4,
          width: '100%',
          maxWidth: 400,
          borderRadius:3,
          backgroundColor: 'white', // form background
        }}
      >
        <Typography variant="h5" gutterBottom align="center" sx={{ fontFamily: 'Josefin Sans' }}>
        Login
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            label="Username"
            name="username"
            fullWidth
            margin="normal"
            value={formData.username}
            onChange={handleChange}
            required
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            fullWidth
            margin="normal"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
          >
            Login
          </Button>
        </form>
      </Paper>
    </Box>
  );
}