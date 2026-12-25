import React from 'react';
import AppRoute from './utils/AppRoute';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      light: '#11B96A',
      main: '#00A859',
      dark: '#007A41',
      contrastText: '#fff',
    },
  },
  typography: {
    fontFamily: ['Poppins', 'Inter', 'sans-serif'].join(','),
  },
});

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <ToastProvider>
        <AuthProvider>
          <AppRoute />
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
};

export default App;
