import React, { useState } from 'react';
// Importing MUI components and icons
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { AccountCircle, Lock, Visibility, VisibilityOff } from '@mui/icons-material';
import Swal from 'sweetalert2'; // For alert dialogs

function LoginForm() {
  // 1. useState Hook: Stores entire form data in a single object
  const [form, setForm] = useState({ userid: '', password: '', showPassword: false });

  // 2. Single function to handle input changes, form submission, and password visibility toggle
  const handleChange = (e) => {
    if (e?.target?.name) {
      // 2.1 Handle input text changes
      setForm({ ...form, [e.target.name]: e.target.value });
    } else if (e === 'submit') {
      // 2.2 Handle form submission
      const payload = { data: 
        { 
          userid: form.userid,
          password: form.password 
        } 
      };

    //console.log('Payload:', payload);

      fetch('http://localhost:1337/api/usernames', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
        .then((res) => res.json())
        .then((data) => {
          console.log('Response:', data);
          Swal.fire({
            title: 'Login Successful!',
            text: `Welcome, ${form.userid}`,
            icon: 'success',
            confirmButtonColor: '#3085d6',
          });
        })
        .catch((err) => {
          console.error(err);
          Swal.fire({
            title: 'Error!',
            text: 'Something went wrong. Please try again.',
            icon: 'error',
          });
        });
    } else if (e === 'togglePassword') {
      // 2.3 Toggle password visibility
      setForm({ ...form, showPassword: !form.showPassword });
    }
  };

  // 3. UI Layout
  return (
    <Box
      sx={{
        minHeight: '500px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Paper
        elevation={12}
        sx={{ p: 4, maxWidth: 420, width: '100%', borderRadius: 4, background: 'white' }}
      >
        {/* Heading */}
        <Typography
          variant="h5"
          fontWeight="bold"
          textAlign="center"
          mb={3}
          color="primary"
        >
          🔐 Login
        </Typography>

        {/* User ID Field */}
        <TextField
          fullWidth
          margin="normal"
          label="User Id"
          name="userid"
          variant="outlined"
          value={form.userid}
          onChange={handleChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <AccountCircle />
              </InputAdornment>
            ),
          }}
        />

        {/* Password Field */}
        <TextField
          fullWidth
          margin="normal"
          label="Password"
          name="password"
          type={form.showPassword ? 'text' : 'password'}
          variant="outlined"
          value={form.password}
          onChange={handleChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Lock />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => handleChange('togglePassword')} edge="end">
                  {form.showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        {/* Submit Button */}
        <Button
          fullWidth
          variant="contained"
          onClick={() => handleChange('submit')}
          sx={{
            mt: 4,
            py: 1.5,
            backgroundColor: '#1976d2',
            '&:hover': { backgroundColor: '#115293' },
            fontWeight: 'bold',
            borderRadius: 3,
          }}
        >
          Login
        </Button>
      </Paper>
    </Box>
  );
}

export default LoginForm;
