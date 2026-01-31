import React, { createContext, useState, useContext, ReactNode } from 'react';
import colors from '../styles/colors';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  themeColors: typeof colors;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'light',
  toggleTheme: () => {},
  themeColors: colors,
});

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>('light');

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  const themeColors = {
    primary: colors.primary,
    background: theme === 'light' ? '#fff' : '#111',
    text: theme === 'light' ? '#111' : '#fff',
    gray: theme === 'light' ? '#777' : '#ccc',
    border: theme === 'light' ? '#eee' : '#333',
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, themeColors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);