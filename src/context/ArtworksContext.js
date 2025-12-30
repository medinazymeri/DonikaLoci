import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiService } from '../services/api';

const ArtworksContext = createContext();

export const ArtworksProvider = ({ children }) => {
  const [artworks, setArtworks] = useState([]);
  const [filteredArtworks, setFilteredArtworks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState({
    medium: null,
    category: null,
    year: null,
    searchQuery: '',
  });

  // Load artworks on mount
  useEffect(() => {
    loadArtworks();
  }, []);

  // Apply filters whenever artworks or filters change
  useEffect(() => {
    applyFilters();
  }, [artworks, selectedFilters]);

  const loadArtworks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await apiService.fetchArtworks();
      setArtworks(data);
    } catch (err) {
      setError(err.message);
      console.error('Error loading artworks:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const applyFilters = () => {
    let filtered = [...artworks];

    if (selectedFilters.medium) {
      filtered = filtered.filter(art => art.medium === selectedFilters.medium);
    }

    if (selectedFilters.category) {
      filtered = filtered.filter(art => art.category === selectedFilters.category);
    }

    if (selectedFilters.year) {
      filtered = filtered.filter(art => art.year === selectedFilters.year);
    }

    if (selectedFilters.searchQuery) {
      const query = selectedFilters.searchQuery.toLowerCase();
      filtered = filtered.filter(
        art =>
          art.title.toLowerCase().includes(query) ||
          art.description.toLowerCase().includes(query) ||
          art.medium.toLowerCase().includes(query)
      );
    }

    setFilteredArtworks(filtered);
  };

  const setFilter = useCallback((filterType, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: value,
    }));
  }, []);

  const clearFilters = useCallback(() => {
    setSelectedFilters({
      medium: null,
      category: null,
      year: null,
      searchQuery: '',
    });
  }, []);

  const searchArtworks = useCallback((query) => {
    setFilter('searchQuery', query);
  }, [setFilter]);

  const getArtworkById = useCallback((id) => {
    return artworks.find(art => art.id === id);
  }, [artworks]);

  const value = {
    artworks,
    filteredArtworks,
    isLoading,
    error,
    selectedFilters,
    setFilter,
    clearFilters,
    searchArtworks,
    getArtworkById,
    refetch: loadArtworks,
  };

  return (
    <ArtworksContext.Provider value={value}>
      {children}
    </ArtworksContext.Provider>
  );
};

export const useArtworks = () => {
  const context = useContext(ArtworksContext);
  if (!context) {
    throw new Error('useArtworks must be used within ArtworksProvider');
  }
  return context;
};
