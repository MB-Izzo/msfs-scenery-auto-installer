import React from 'react';
import { createRoot } from 'react-dom/client';
import Home from './home';
import '@mantine/core/styles.css';
import { createTheme, MantineProvider } from '@mantine/core';

const theme = createTheme({
  /** Put your mantine theme override here */
});

const root = createRoot(document.body);
root.render(
    <MantineProvider theme={theme} defaultColorScheme='dark'>
        <Home />
    </MantineProvider>
);
