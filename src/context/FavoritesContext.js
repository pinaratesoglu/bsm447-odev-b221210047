import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_STORAGE_KEY = '@starwars_favorites';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [savedCharacters, setSavedCharacters] = useState([]);

  useEffect(() => {
    async function loadFavorites() {
      try {
        const stored = await AsyncStorage.getItem(FAVORITES_STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            setSavedCharacters(parsed);
          }
        }
      } catch (error) {
        console.warn('Kaydedilenler okunamadi:', error);
      }
    }

    loadFavorites();
  }, []);

  const persistFavorites = async (nextList) => {
    try {
      await AsyncStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(nextList));
    } catch (error) {
      console.warn('Kaydedilenler saklanamadi:', error);
    }
  };

  const isSaved = (url) => {
    if (!url) {
      return false;
    }
    return savedCharacters.some((item) => item.url === url);
  };

  const toggleSave = (character) => {
    if (!character?.url) {
      return;
    }
    setSavedCharacters((prev) => {
      const exists = prev.some((item) => item.url === character.url);
      const nextList = exists
        ? prev.filter((item) => item.url !== character.url)
        : [...prev, character];
      persistFavorites(nextList);
      return nextList;
    });
  };

  const removeSaved = (url) => {
    if (!url) {
      return;
    }
    setSavedCharacters((prev) => {
      const nextList = prev.filter((item) => item.url !== url);
      persistFavorites(nextList);
      return nextList;
    });
  };

  return (
    <FavoritesContext.Provider
      value={{ savedCharacters, isSaved, toggleSave, removeSaved }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites, FavoritesProvider icinde kullanilmalidir.');
  }
  return context;
}
