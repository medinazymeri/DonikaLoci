import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CACHE_DURATION, API_BASE_URL } from '../constants';
import { mockArtworks, mockArtist, mockExhibitions } from './mockData';

// For development, we'll use mock data
const USE_MOCK_DATA = true;

class ApiService {
  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
    });
  }

  // Cache helpers
  async getCache(key) {
    try {
      const cached = await AsyncStorage.getItem(`cache_${key}`);
      if (!cached) return null;

      const { data, timestamp } = JSON.parse(cached);
      if (Date.now() - timestamp > CACHE_DURATION) {
        await AsyncStorage.removeItem(`cache_${key}`);
        return null;
      }

      return data;
    } catch (error) {
      console.error(`Error getting cache for ${key}:`, error);
      return null;
    }
  }

  async setCache(key, data) {
    try {
      await AsyncStorage.setItem(
        `cache_${key}`,
        JSON.stringify({
          data,
          timestamp: Date.now(),
        })
      );
    } catch (error) {
      console.error(`Error setting cache for ${key}:`, error);
    }
  }

  // Artwork endpoints
  async fetchArtworks() {
    if (USE_MOCK_DATA) {
      return mockArtworks;
    }

    const cached = await this.getCache('artworks');
    if (cached) return cached;

    try {
      const response = await this.client.get('/api/artworks');
      await this.setCache('artworks', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching artworks:', error);
      throw error;
    }
  }

  async fetchArtworkById(id) {
    if (USE_MOCK_DATA) {
      return mockArtworks.find(art => art.id === id);
    }

    const cached = await this.getCache(`artwork_${id}`);
    if (cached) return cached;

    try {
      const response = await this.client.get(`/api/artworks/${id}`);
      await this.setCache(`artwork_${id}`, response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching artwork:', error);
      throw error;
    }
  }

  // Artist biography
  async fetchArtistBio() {
    if (USE_MOCK_DATA) {
      return mockArtist;
    }

    const cached = await this.getCache('artist_bio');
    if (cached) return cached;

    try {
      const response = await this.client.get('/api/artist/bio');
      await this.setCache('artist_bio', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching artist bio:', error);
      throw error;
    }
  }

  // Exhibitions
  async fetchExhibitions() {
    if (USE_MOCK_DATA) {
      return mockExhibitions;
    }

    const cached = await this.getCache('exhibitions');
    if (cached) return cached;

    try {
      const response = await this.client.get('/api/exhibitions');
      await this.setCache('exhibitions', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching exhibitions:', error);
      throw error;
    }
  }

  // Contact form submission
  async sendContactMessage(formData) {
    try {
      const response = await this.client.post('/api/contact', formData);
      return response.data;
    } catch (error) {
      console.error('Error sending contact message:', error);
      throw error;
    }
  }

  // Clear cache
  async clearCache() {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const cacheKeys = keys.filter(key => key.startsWith('cache_'));
      await AsyncStorage.multiRemove(cacheKeys);
    } catch (error) {
      console.error('Error clearing cache:', error);
    }
  }
}

export const apiService = new ApiService();
