import React from 'react';
import { ThemeProvider, createTheme, CssBaseline, Container } from '@mui/material';
import Form from './LoginForm';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#673ab7',
    },
    secondary: {
      main: '#ff5722',
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
  },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="sm" sx={{ mt: 6 }}>
        <Form />
      </Container>
    </ThemeProvider>
  );
}
