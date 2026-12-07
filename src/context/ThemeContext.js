import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const THEME_STORAGE_KEY = '@starwars_theme';

export const lightTheme = {
  mode: 'light',
  background: '#f3f4f6',
  card: '#ffffff',
  text: '#111827',
  secondaryText: '#6b7280',
  border: '#e5e7eb',
  primary: '#1e3a8a',
  primaryText: '#ffffff',
  danger: '#dc2626',
  inputBackground: '#ffffff',
  headerBackground: '#ffffff',
  headerText: '#111827',
  tabBarBackground: '#ffffff',
  tabBarActive: '#1e3a8a',
  tabBarInactive: '#9ca3af',
};

export const darkTheme = {
  mode: 'dark',
  background: '#0f172a',
  card: '#1e293b',
  text: '#f8fafc',
  secondaryText: '#94a3b8',
  border: '#334155',
  primary: '#facc15',
  primaryText: '#0f172a',
  danger: '#ef4444',
  inputBackground: '#1e293b',
  headerBackground: '#1e293b',
  headerText: '#f8fafc',
  tabBarBackground: '#1e293b',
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
