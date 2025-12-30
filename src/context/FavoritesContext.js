import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const FavoritesContext = createContext();

const FAVORITES_KEY = '@favorites';

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load favorites from AsyncStorage on mount
  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const data = await AsyncStorage.getItem(FAVORITES_KEY);
      if (data) {
        setFavorites(JSON.parse(data));
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveFavorites = async (favs) => {
    try {
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  };

  const addFavorite = useCallback((artwork) => {
    setFavorites(prev => {
      const exists = prev.find(fav => fav.id === artwork.id);
      if (exists) return prev;

      const updated = [...prev, artwork];
      saveFavorites(updated);
      return updated;
    });
  }, []);

  const removeFavorite = useCallback((artworkId) => {
    setFavorites(prev => {
      const updated = prev.filter(fav => fav.id !== artworkId);
      saveFavorites(updated);
      return updated;
    });
  }, []);

  const toggleFavorite = useCallback((artwork) => {
    const isFavorite = favorites.some(fav => fav.id === artwork.id);
    if (isFavorite) {
      removeFavorite(artwork.id);
    } else {
      addFavorite(artwork);
    }
  }, [favorites, addFavorite, removeFavorite]);

  const isFavorite = useCallback((artworkId) => {
    return favorites.some(fav => fav.id === artworkId);
  }, [favorites]);

  const clearFavorites = useCallback(async () => {
    setFavorites([]);
    try {
      await AsyncStorage.removeItem(FAVORITES_KEY);
    } catch (error) {
      console.error('Error clearing favorites:', error);
    }
  }, []);

  const value = {
    favorites,
    isLoading,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
    clearFavorites,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }
  return context;
};
