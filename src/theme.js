// src/theme.js
export const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === 'light'
      ? {
          primary: { main: '#3f3f7f' },
          background: { default: '#f5f5f5', paper: '#fff' },
          text: { primary: '#000' },
        }
      : {
          primary: { main: '#2189b9' },
          background: { default: '#121212', paper: '#1d1d1d' },
          text: { primary: '#fff' },
        }),
  },
});