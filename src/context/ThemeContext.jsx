import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const defaultTheme = localStorage.getItem('dashboardTheme') ||
    'linear-gradient(120deg, #e0e7ff 0%, #f0f4ff 100%)';
  const [theme, setTheme] = useState(defaultTheme);

  useEffect(() => {
    localStorage.setItem('dashboardTheme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);