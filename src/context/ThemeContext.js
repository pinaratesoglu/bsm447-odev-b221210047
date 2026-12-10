import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const THEME_STORAGE_KEY = '@starwars_theme';

export const lightTheme = {
  mode: 'light',
  background: '#f3f4f6',
  card: 'rgba(255, 255, 255, 0.86)',
  text: '#111827',
  secondaryText: '#4b5563',
  border: 'rgba(209, 213, 219, 0.9)',
  primary: '#1e3a8a',
  primaryText: '#ffffff',
  danger: '#dc2626',
  inputBackground: 'rgba(255, 255, 255, 0.9)',
  headerBackground: '#ffffff',
  headerText: '#111827',
  tabBarBackground: '#ffffff',
  tabBarActive: '#1e3a8a',
  tabBarInactive: '#9ca3af',
};

export const darkTheme = {
  mode: 'dark',
  background: '#0f172a',
  card: 'rgba(15, 23, 42, 0.78)',
  text: '#f8fafc',
  secondaryText: '#cbd5e1',
  border: 'rgba(71, 85, 105, 0.85)',
  primary: '#facc15',
  primaryText: '#0f172a',
  danger: '#ef4444',
  inputBackground: 'rgba(15, 23, 42, 0.85)',
  headerBackground: '#0f172a',
  headerText: '#f8fafc',
  tabBarBackground: '#0f172a',
  tabBarActive: '#facc15',
  tabBarInactive: '#64748b',
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    async function loadTheme() {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        if (savedTheme === 'dark') {
          setIsDark(true);
        } else if (savedTheme === 'light') {
          setIsDark(false);
        }
      } catch (error) {
        console.warn('Tema okunamadi:', error);
      }
    }

    loadTheme();
  }, []);

  const toggleTheme = async () => {
    const nextIsDark = !isDark;
    setIsDark(nextIsDark);
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, nextIsDark ? 'dark' : 'light');
    } catch (error) {
      console.warn('Tema kaydedilemedi:', error);
    }
  };

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme, ThemeProvider icinde kullanilmalidir.');
  }
  return context;
}
