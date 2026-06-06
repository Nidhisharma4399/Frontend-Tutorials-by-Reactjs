import React, { useState } from 'react';
import axios from 'axios';
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  InputAdornment,
  IconButton,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Lock,
  AccountCircle,
} from '@mui/icons-material';
import toast, { Toaster } from 'react-hot-toast';
import { BaseUrl } from './Library/Helper'; // adjust the path based on file location

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const [apiPayload, setApiPayload] = useState({
    data: {
      username: '',
      password: '',
    },
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    if (type === 'submit') {
      const { username, password } = apiPayload.data;
      if (username && password) {
        // Calling API by Axios
        axios
          .post(`${BaseUrl}/api/userdetails`, apiPayload)
          .then((res) => {
            toast.success('Logged in successfully!');
            console.log('Response:', res.data);
          })
          .catch((err) => {
            toast.error('Login failed');
            console.error('Error:', err);
          });
      } else {
        toast.error('Please fill in all fields');
      }
    } else {
      //  Update nested state safely
      setApiPayload((prev) => ({
        ...prev,
        data: {
          ...prev.data,
          [name]: value,
        },
      }));
    }
  };

  return (
    <Box
      sx={{
        height: '400px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Toaster position="top-center" />
      <Paper elevation={4} sx={{ p: 4, width: 350, borderRadius: 3 }}>
        <Typography variant="h5" gutterBottom align="center" fontWeight="bold">
          Login
        </Typography>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleChange({ target: { type: 'submit' } });
          }}
        >
          <TextField
            fullWidth
            label="Username"
            variant="outlined"
            margin="normal"
            name="username"
            value={apiPayload.data.username}
            onChange={handleChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <AccountCircle />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            label="Password"
            variant="outlined"
            margin="normal"
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={apiPayload.data.password}
            onChange={handleChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Lock />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2, py: 1.5, fontWeight: 'bold' }}
          >
            Login
          </Button>
        </form>
      </Paper>
    </Box>
  );
}

export default LoginForm;
