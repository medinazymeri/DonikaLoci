# Feature Implementation Guide

## Overview
This guide explains how to implement and customize major features in the Doni Kaloci app.

---

## 1. Dark/Light Mode

### How It Works
The app automatically detects the current theme preference and saves it to AsyncStorage.

### Location
- Context: `src/context/ThemeContext.js`
- Colors: `src/constants/colors.js`
- Usage: `useTheme()` hook

### Implementation Example
```javascript
import { useTheme } from '../context/ThemeContext';

const MyComponent = () => {
  const { theme, isDark, toggleTheme } = useTheme();
  
  return (
    <View style={{ backgroundColor: theme.colors.background }}>
      <Text style={{ color: theme.colors.text }}>Current theme: {isDark ? 'Dark' : 'Light'}</Text>
      <TouchableOpacity onPress={toggleTheme}>
        <Text>Toggle Theme</Text>
      </TouchableOpacity>
    </View>
  );
};
```

### Customization
Edit `src/constants/colors.js` to change the color palette for both light and dark themes.

---

## 2. Multi-Language Support

### Supported Languages
- English (en)
- Albanian / Shqip (sq)

### Location
- Context: `src/context/LanguageContext.js`
- Translations: `src/i18n/translations.js`
- i18n Library: `i18n-js`

### Implementation Example
```javascript
import { useLanguage } from '../context/LanguageContext';

const MyComponent = () => {
  const { t, locale, setLanguage } = useLanguage();
  
  return (
    <View>
      <Text>{t('home.title')}</Text>
      <TouchableOpacity onPress={() => setLanguage('sq')}>
        <Text>{t('common.language')}</Text>
      </TouchableOpacity>
    </View>
  );
};
```

### Adding a New Language
1. Open `src/i18n/translations.js`
2. Add new language object:
```javascript
export const fr = {
  'home.title': 'Doni Kaloci',
  'home.subtitle': 'Explorateur d\'Art Contemporain',
  // ... more translations
};
```
3. Update i18n setup in LanguageContext:
```javascript
I18n.translations = { en, sq, fr };
```

---

## 3. Artwork Filtering & Search

### How It Works
The ArtworksContext manages filtering state and provides real-time search.

### Location
- Context: `src/context/ArtworksContext.js`
- Component: `src/components/FilterComponent.js`
- Service: `src/services/api.js` with cache

### Implementation Example
```javascript
import { useArtworks } from '../context/ArtworksContext';
import FilterComponent from '../components/FilterComponent';

const PortfolioScreen = () => {
  const {
    filteredArtworks,
    selectedFilters,
    setFilter,
    clearFilters,
    searchArtworks,
  } = useArtworks();

  return (
    <View>
      <FilterComponent
        selectedFilters={selectedFilters}
        onFilterChange={setFilter}
        onClear={clearFilters}
      />
      
      <ArtworkGrid artworks={filteredArtworks} />
    </View>
  );
};
```

### Filter Types
- **medium**: oil, acrylic, watercolor, digital, mixed
- **category**: portrait, landscape, abstract, figurative
- **searchQuery**: Full-text search

### Customization
Add new filter types by:
1. Extending ARTWORK_MEDIUMS or ARTWORK_CATEGORIES in `src/constants/index.js`
2. Adding translations in `src/i18n/translations.js`
3. Updating FilterComponent to include new filters

---

## 4. Favorites Management

### How It Works
Favorites are stored in AsyncStorage and synced with the Favorites context.

### Location
- Context: `src/context/FavoritesContext.js`
- Storage Key: `@favorites`

### Implementation Example
```javascript
import { useFavorites } from '../context/FavoritesContext';

const ArtworkCard = ({ artwork }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  
  const isLiked = isFavorite(artwork.id);
  
  return (
    <TouchableOpacity
      style={{
        backgroundColor: isLiked ? '#8b4513' : '#e0e0e0'
      }}
      onPress={() => toggleFavorite(artwork)}
    >
      <Text>♥</Text>
    </TouchableOpacity>
  );
};
```

### Available Methods
```javascript
const {
  favorites,              // Array of favorite artworks
  isFavorite(id),        // Check if artwork is favorited
  addFavorite(artwork),  // Add to favorites
  removeFavorite(id),    // Remove from favorites
  toggleFavorite(artwork), // Toggle favorite status
  clearFavorites(),      // Clear all favorites
} = useFavorites();
```

---

## 5. Image Sharing

### How It Works
Uses native sharing via Expo's sharing API.

### Location
- Implementation: `src/components/GalleryViewer.js`
- Library: `expo-sharing`

### Code Example
```javascript
import * as Sharing from 'expo-sharing';

const handleShare = async () => {
  try {
    await Sharing.shareAsync(artwork.imageUrl, {
      mimeType: 'image/*',
      message: `Check out: ${artwork.title}`,
    });
  } catch (error) {
    console.error('Error sharing:', error);
  }
};
```

---

## 6. Data Caching & Offline Mode

### How It Works
The API service automatically caches artwork data with a 24-hour TTL.

### Location
- Service: `src/services/api.js`
- Storage: AsyncStorage with `cache_` prefix

### Cache Configuration
```javascript
// In src/constants/index.js
export const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours
```

### Clear Cache
```javascript
import { apiService } from '../services/api';

// Clear all cached data
await apiService.clearCache();
```

### Manual Cache Control
```javascript
// Get cached data
const cached = await apiService.getCache('artworks');

// Set cache data
await apiService.setCache('artworks', data);
```

---

## 7. Contact Form Submission

### How It Works
Validates input and sends data to the API.

### Location
- Component: `src/components/ContactForm.js`
- Service: `src/services/api.js`

### Implementation
The form validates:
- Non-empty name
- Valid email format
- Non-empty message

### Customization
Extend validation in ContactForm.js:

```javascript
const validatePhone = (phone) => {
  const regex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
  return regex.test(phone);
};
```

---

## 8. Navigation Flow

### Tab Navigation
The app uses bottom-tab navigation with stack navigators inside each tab.

### Navigation Structure
```
TabNavigator
├── Home (Stack)
│   ├── HomeScreen
│   └── ArtworkDetailScreen
├── Portfolio (Stack)
│   ├── PortfolioScreen
│   └── ArtworkDetailScreen
├── Bio
├── Favorites (Stack)
│   ├── FavoritesScreen
│   └── ArtworkDetailScreen
├── Contact
└── Settings
```

### Navigate Programmatically
```javascript
const { navigation } = props; // From screen props

// Navigate to another screen
navigation.navigate('ArtworkDetail', { artwork });

// Go back
navigation.goBack();

// Reset navigation
navigation.reset({
  index: 0,
  routes: [{ name: 'Home' }],
});
```

---

## 9. Adding Real Backend API

### Steps to Switch from Mock Data

1. **Update API Service**
```javascript
// In src/services/api.js
const USE_MOCK_DATA = false; // Change to false

// Update API_BASE_URL
export const API_BASE_URL = 'https://your-api.com';
```

2. **Ensure API Returns Correct Format**
```javascript
// Your API should return artworks in this format:
{
  id: string,
  title: string,
  imageUrl: string,
  thumbnailUrl: string,
  medium: string,
  year: number,
  dimensions: string,
  description: string,
  category: string,
  priceRange?: string,
  exhibitionHistory?: string[],
  createdAt: timestamp
}
```

3. **Test Data Loading**
The ArtworksContext will automatically handle loading states and errors.

---

## 10. Customizing the Design

### Color Scheme
Edit `src/constants/colors.js`:
```javascript
export const colors = {
  primary: '#your-color',
  secondary: '#your-color',
  accent: '#your-color',
  // ... more colors
};
```

### Typography
Edit `src/constants/typography.js`:
```javascript
export const fontSize = {
  h1: 48,
  h2: 40,
  // ... more sizes
};
```

### Spacing
Edit `src/constants/spacing.js`:
```javascript
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  // ... more spacing
};
```

---

## 11. Adding New Screens

### Steps

1. **Create the screen component**
```javascript
// src/screens/NewScreen.js
import React from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const NewScreen = () => {
  const { theme } = useTheme();
  
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <Text style={{ color: theme.colors.text }}>New Screen</Text>
    </SafeAreaView>
  );
};

export default NewScreen;
```

2. **Add to exports**
```javascript
// src/screens/index.js
export { default as NewScreen } from './NewScreen';
```

3. **Add to navigation**
```javascript
// src/navigation/TabNavigator.js
<Tab.Screen
  name="NewTab"
  component={NewScreen}
  options={{
    tabBarLabel: 'New',
    tabBarIcon: ({ focused }) => <TabIcon name="✨" focused={focused} />,
  }}
/>
```

---

## 12. Debugging Tips

### Console Logging
```javascript
console.log('Data:', data);
console.error('Error:', error);
console.warn('Warning:', warning);
```

### React DevTools
- Use Expo DevTools in the terminal
- Inspect component hierarchy
- Check props and state

### Network Debugging
```javascript
// Log API calls
apiService.client.interceptors.response.use(
  response => {
    console.log('API Response:', response);
    return response;
  },
  error => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);
```

### Storage Debugging
```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

// View all stored data
const allKeys = await AsyncStorage.getAllKeys();
const allData = await AsyncStorage.multiGet(allKeys);
console.log(allData);

// Clear specific item
await AsyncStorage.removeItem('key');
```

---

## Common Customizations

### Change Hero Image
```javascript
// src/screens/HomeScreen.js
<HeroBanner
  imageUrl="https://your-image-url.jpg"
  onPress={() => navigation.navigate('Portfolio')}
/>
```

### Modify Artwork Card Layout
```javascript
// src/components/ArtworkCard.js
// Edit styles to change card height, padding, etc.
const styles = StyleSheet.create({
  card: {
    // ... customize here
  },
});
```

### Add New Filter Type
```javascript
// 1. Add to constants
export const ARTWORK_MEDIUMS = ['oil', 'acrylic', 'digital', 'your-new-type'];

// 2. Add translations
export const en = {
  'filter.your-new-type': 'Your Type',
};

// 3. FilterComponent automatically includes it
```

---

## Troubleshooting Features

### Favorites Not Persisting
- Check AsyncStorage permissions
- Verify data structure is correct
- Clear AsyncStorage and retry

### Images Not Loading
- Verify image URLs are accessible
- Check image format (JPG, PNG, WebP)
- Test URLs in browser first

### Language Not Switching
- Verify translations exist for all keys
- Check AsyncStorage for language setting
- Restart app to confirm persistence

### Filters Not Working
- Ensure artwork data includes the filter fields
- Check that filter keys match exactly
- Verify mock data has proper structure

---

## Performance Tips

1. **Image Optimization**
   - Use thumbnails for list views
   - Use full images for detail views
   - Consider WebP format for better compression

2. **List Rendering**
   - Use FlatList with numColumns for grids
   - Implement keyExtractor for unique keys
   - Use scrollEnabled={false} for nested lists

3. **State Management**
   - Split contexts by concern
   - Use useCallback for expensive operations
   - Memoize context values

4. **Caching**
   - Set appropriate TTL values
   - Clear cache on app update
   - Cache only essential data

---

This guide covers the main customizable features. For more details, refer to the specific files mentioned and the main README.md.
