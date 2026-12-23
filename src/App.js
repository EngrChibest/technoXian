import React from 'react';
import AppRoute from './utils/AppRoute';
import { AuthProvider } from './context/AuthContext';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const App = () => {

  const theme = createTheme({
    palette: {
      primary: {
        light: '#11B96A',
        main: '#00A859',
        dark: '#008C4A',
        contrastText: '#fff',
      }
    },
    typography: {
      fontFamily: [
        'Poppins',
        'sans-serif',
      ].join(','),
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <AppRoute />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;