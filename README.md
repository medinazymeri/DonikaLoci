# Doni Kaloci - React Native Mobile Application

A stunning React Native mobile application showcasing the artistic portfolio of contemporary artist Doni Kaloci. The app features beautiful artwork displays, filtering capabilities, favorites management, and more.

## 🎨 Features

### Core Features
- **Home Screen**: Hero banner with featured artworks and quick access to portfolio
- **Portfolio**: Browse all artworks with advanced filtering by medium, category, and year
- **Gallery Viewer**: Detailed artwork view with full-screen image, metadata, and exhibition history
- **Artist Biography**: Comprehensive biography with career timeline and awards
- **Contact Form**: Direct messaging system with validation
- **Favorites System**: Save favorite artworks for later viewing
- **Search**: Real-time search across artworks by title, description, and medium

### Technical Features
- **Dark/Light Mode**: Theme switching with persistent storage
- **Multi-language Support**: Bilingual interface (English & Albanian - Shqip)
- **Offline Mode**: Cached artwork data for offline viewing
- **Image Sharing**: Share artworks via native sharing
- **Performance Optimized**: Lazy loading, image optimization, and efficient re-rendering
- **Responsive Design**: Supports both portrait and landscape orientations

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`

### Setup Steps

1. **Clone or navigate to the project directory**
```bash
cd c:\Users\SSD\Desktop\DONIKA\DONIKA
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Start the development server**
```bash
npm start
# or
expo start
```

4. **Run on specific platform**
```bash
# iOS
npm run ios
# or
expo start --ios

# Android
npm run android
# or
expo start --android

# Web
npm run web
# or
expo start --web
```

## 🗂️ Project Structure

```
src/
├── components/              # Reusable UI components
│   ├── HeroBanner.js       # Hero section with CTA
│   ├── ArtworkCard.js      # Individual artwork card
│   ├── ArtworkGrid.js      # Grid layout for artworks
│   ├── FilterComponent.js  # Advanced filtering UI
│   ├── ContactForm.js      # Contact form with validation
│   ├── GalleryViewer.js    # Full-screen artwork viewer
│   └── index.js            # Component exports
├── screens/                # Screen components
│   ├── HomeScreen.js       # Home/dashboard
│   ├── PortfolioScreen.js  # Portfolio with filtering
│   ├── ArtworkDetailScreen.js # Detailed artwork view
│   ├── BioScreen.js        # Artist biography
│   ├── ContactScreen.js    # Contact page
│   ├── FavoritesScreen.js  # Saved favorites
│   ├── SettingsScreen.js   # App settings
│   └── index.js            # Screen exports
├── context/                # Context API for state management
│   ├── ThemeContext.js     # Dark/light mode management
│   ├── ArtworksContext.js  # Artworks data & filtering
│   ├── FavoritesContext.js # Favorites management
│   ├── LanguageContext.js  # i18n configuration
│   └── index.js            # Context exports
├── services/               # External services & APIs
│   ├── api.js              # API client with caching
│   └── mockData.js         # Mock artworks & artist data
├── constants/              # App-wide constants
│   ├── colors.js           # Color palette for light & dark themes
│   ├── typography.js       # Typography scales & font families
│   ├── spacing.js          # Spacing & border radius scales
│   ├── themes.js           # Theme definitions
│   └── index.js            # Constants exports
├── navigation/             # Navigation configuration
│   ├── HomeStackNavigator.js
│   ├── PortfolioStackNavigator.js
│   ├── FavoritesStackNavigator.js
│   ├── TabNavigator.js     # Bottom tab navigation
│   └── index.js            # Navigation exports
├── i18n/                   # Internationalization
│   └── translations.js     # EN & SQ translations
├── hooks/                  # Custom React hooks (expandable)
└── utils/                  # Utility functions (expandable)
```

## 🎯 Key Components & Screens

### Components

#### HeroBanner
- Large background image with overlay
- Animated CTA button
- Perfect for hero sections

#### ArtworkCard
- Thumbnail image display
- Artwork title and metadata
- Favorite toggle button
- Responsive grid layout

#### ArtworkGrid
- 2-column responsive layout
- FlatList with scrolling optimization
- Empty state handling

#### FilterComponent
- Modal-based filtering interface
- Multiple filter criteria (medium, category, year)
- Tag-based UI with visual feedback

#### ContactForm
- Form validation (name, email, message)
- Loading states
- Error handling
- Success notifications

#### GalleryViewer
- Full-screen image display
- Artwork metadata and details
- Exhibition history
- Share functionality
- Favorite toggle

### Screens

#### HomeScreen
- Hero banner
- Featured artworks showcase
- Navigation to portfolio

#### PortfolioScreen
- Search functionality
- Advanced filtering system
- Grid view of all artworks
- Quick access to favorites

#### ArtworkDetailScreen
- Full artwork information
- High-resolution image display
- Sharing capabilities
- Add to favorites

#### BioScreen
- Artist profile information
- Career timeline
- Awards and achievements
- Educational background

#### ContactScreen
- Structured contact form
- Email validation
- Direct messaging

#### FavoritesScreen
- Collection of saved artworks
- Same grid interface as portfolio
- Persistent storage

#### SettingsScreen
- Theme toggling (dark/light mode)
- Language selection (English/Albanian)
- App information

## 🎨 Design System

### Colors
- **Primary**: #1a1a1a (Artistic black)
- **Secondary**: #c49a6c (Faded gold)
- **Accent**: #8b4513 (Art brown)
- **Background**: #f8f5f2 (Cream)
- **Text**: #2c2c2c

### Typography
- **Headlines**: Playfair Display (Bold, Medium)
- **Body**: Montserrat (Regular, Light)
- **Captions**: Open Sans

### Spacing Scale
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- xxl: 40px

## 📱 State Management

### ThemeContext
Manages dark/light mode with persistent storage using AsyncStorage.

**Usage:**
```javascript
const { theme, isDark, toggleTheme } = useTheme();
```

### ArtworksContext
Manages artwork data, filtering, and searching.

**Usage:**
```javascript
const { 
  artworks, 
  filteredArtworks, 
  selectedFilters, 
  setFilter, 
  searchArtworks 
} = useArtworks();
```

### FavoritesContext
Manages user's favorite artworks with persistent storage.

**Usage:**
```javascript
const { 
  favorites, 
  isFavorite, 
  toggleFavorite, 
  addFavorite, 
  removeFavorite 
} = useFavorites();
```

### LanguageContext
Manages app language with i18n support (EN & SQ).

**Usage:**
```javascript
const { locale, setLanguage, t } = useLanguage();
```

## 🔌 API & Data

The app uses mock data stored in `src/services/mockData.js` but can be easily configured to use real APIs.

### Mock Data Structure

**Artwork Model:**
```javascript
{
  id: string,
  title: string,
  imageUrl: string,
  thumbnailUrl: string,
  medium: 'oil' | 'acrylic' | 'watercolor' | 'digital' | 'mixed',
  year: number,
  dimensions: string,
  description: string,
  category: 'portrait' | 'landscape' | 'abstract' | 'figurative',
  priceRange: string,
  exhibitionHistory: string[],
  createdAt: timestamp
}
```

### API Service

The `apiService` in `src/services/api.js` provides:
- Artwork fetching with caching
- Artist biography retrieval
- Exhibition data
- Contact form submission
- Automatic cache management (24-hour TTL)

## 🌍 Internationalization

The app supports two languages:
- **English** (en)
- **Albanian - Shqip** (sq)

Translations are centralized in `src/i18n/translations.js`. To add more languages, simply extend the translations object.

## 🎯 Navigation Structure

```
TabNavigator (Bottom Tabs)
├── Home Stack
│   ├── HomeScreen
│   └── ArtworkDetailScreen
├── Portfolio Stack
│   ├── PortfolioScreen
│   └── ArtworkDetailScreen
├── BioScreen
├── Favorites Stack
│   ├── FavoritesScreen
│   └── ArtworkDetailScreen
├── ContactScreen
└── SettingsScreen
```

## ⚙️ Configuration

### Changing API Endpoints

Update `src/constants/index.js`:
```javascript
export const API_BASE_URL = 'https://your-api.com';
```

### Switching from Mock to Real Data

In `src/services/api.js`:
```javascript
const USE_MOCK_DATA = false; // Set to false for real API
```

### Customizing Colors & Typography

- Edit `src/constants/colors.js` for colors
- Edit `src/constants/typography.js` for fonts
- Edit `src/constants/spacing.js` for spacing

## 📊 Performance Optimization

- Lazy loading of images
- Efficient FlatList rendering with numColumns
- Context memoization to prevent unnecessary re-renders
- AsyncStorage caching with TTL
- Optimized image sizes with thumbnails

## 🧪 Testing

The app includes mock data suitable for testing all features:
- 6 sample artworks with varied mediums and categories
- Complete artist biography
- Mock exhibitions
- Sample contact submissions

## 📱 Supported Platforms

- **iOS**: iPhone 8 and newer
- **Android**: Android 8.0+ (API 26+)
- **Web**: Modern browsers (React Native Web)

## 📦 Dependencies

### Core
- `react-native`: Mobile framework
- `expo`: Development platform
- `react-navigation`: Navigation library

### State Management & Data
- `axios`: HTTP client
- `@react-native-async-storage/async-storage`: Local storage
- `i18n-js`: Internationalization

### UI & Gestures
- `react-native-gesture-handler`: Touch handling
- `react-native-reanimated`: Animations
- `react-native-screens`: Native navigation
- `expo-sharing`: Native sharing
- `expo-image`: Optimized image handling

## 🚀 Deployment

### Android APK Build
```bash
eas build --platform android
```

### iOS IPA Build
```bash
eas build --platform ios
```

### Web Deployment
```bash
expo export:web
```

## 🔒 Security & GDPR

- Contact form submissions are validated
- No sensitive data stored locally without encryption
- User preferences stored in AsyncStorage (device-only)
- Compliant with basic GDPR principles

## 📝 Future Enhancements

- Real backend API integration
- User authentication & profiles
- Payment integration for artwork purchases
- Social media integration
- Push notifications for exhibitions
- AR artwork preview
- Video content support
- Advanced analytics

## 📞 Support & Contact

For questions or issues with the app, refer to the Contact screen in the application.

## 📄 License

Copyright © 2024 - All rights reserved

---

**Version**: 1.0.0  
**Last Updated**: December 2024  
**Target**: iOS & Android Devices
