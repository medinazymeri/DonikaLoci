# Getting Started with Doni Kaloci App

## Quick Start Guide

### 1. Prerequisites Setup
Before starting development, make sure you have:

```bash
# Install Node.js from https://nodejs.org/ (v14+)
# Verify installation
node --version
npm --version

# Install Expo CLI globally
npm install -g expo-cli
```

### 2. Installation

```bash
# Navigate to project
cd c:\Users\SSD\Desktop\DONIKA\DONIKA

# Install dependencies
npm install

# If you have issues, try:
npm install --legacy-peer-deps
```

### 3. Run Development Server

```bash
# Start Expo server
npm start

# Or use expo directly
expo start
```

### 4. Test on Your Device

**Option A: Using Expo Go App (Easiest)**
1. Download "Expo Go" from App Store or Google Play
2. Open the app
3. Scan the QR code from the terminal
4. The app will load on your device

**Option B: iOS Simulator (Mac only)**
```bash
npm run ios
```

**Option C: Android Emulator**
```bash
npm run android
```

**Option D: Web Browser**
```bash
npm run web
```

## Project Structure Explained

```
src/
├── components/          → Reusable components (buttons, cards, etc.)
├── screens/            → Full-page screens (Home, Portfolio, etc.)
├── context/            → State management (Theme, Artworks, etc.)
├── services/           → API calls & mock data
├── constants/          → Colors, spacing, typography
├── navigation/         → App routing structure
└── i18n/              → Language translations
```

## Key Features to Explore

### 1. Browse Artworks
- Go to "Portfolio" tab
- Use filters to narrow down by medium, category
- Click any artwork to see full details

### 2. Save Favorites
- Click the ❤ icon on any artwork
- View all saved works in "Favorites" tab

### 3. Change Theme
- Go to "Settings" tab
- Toggle "Dark Mode" switch

### 4. Change Language
- Go to "Settings" tab
- Select English or Shqip

### 5. Contact Artist
- Go to "Contact" tab
- Fill in the form to send a message

## Common Tasks

### Add More Artworks

Edit `src/services/mockData.js`:

```javascript
export const mockArtworks = [
  // ... existing artworks
  {
    id: '7',
    title: 'Your New Artwork',
    imageUrl: 'https://your-image-url.jpg',
    thumbnailUrl: 'https://your-thumbnail-url.jpg',
    medium: 'oil',
    year: 2024,
    dimensions: '100 x 120 cm',
    description: 'Artwork description here',
    category: 'portrait',
    priceRange: '$2,000 - $3,000',
    exhibitionHistory: ['Gallery Name, 2024'],
    createdAt: new Date().getTime(),
  },
];
```

### Change Colors

Edit `src/constants/colors.js`:

```javascript
export const colors = {
  primary: '#1a1a1a',     // Your color here
  secondary: '#c49a6c',   // Your color here
  accent: '#8b4513',      // Your color here
  // ... more colors
};
```

### Add New Translation

Edit `src/i18n/translations.js`:

```javascript
export const en = {
  'your.key': 'Your English text',
  // ...
};

export const sq = {
  'your.key': 'Teksti juaj në shqip',
  // ...
};
```

Then use in components:
```javascript
const { t } = useLanguage();
<Text>{t('your.key')}</Text>
```

## Troubleshooting

### Dependencies Not Installing
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules
npm install
```

### Port Already in Use
```bash
# Run on different port
expo start -p 3001
```

### Module Not Found Errors
```bash
# Ensure all imports have correct paths
# Check that file names match exactly (case-sensitive on Linux/Mac)
```

### Expo Go App Connection Issues
- Make sure your phone is on the same WiFi as your computer
- Check firewall settings
- Try using tunnel mode: `expo start --tunnel`

## Development Tips

1. **Hot Reload**: Changes are automatically reloaded
2. **Error Messages**: Check terminal for detailed error messages
3. **React DevTools**: Use Expo DevTools for debugging
4. **Check Console**: Use `console.log()` for debugging

## Building for Production

### Android APK
```bash
# Requires EAS (Expo Application Services)
eas build --platform android --local
```

### iOS IPA
```bash
eas build --platform ios --local
```

### Web
```bash
expo export:web
# Files will be in web-build/ folder
```

## Next Steps

1. ✅ Complete basic setup
2. ✅ Explore the app on a device/simulator
3. ✅ Customize colors and branding
4. ✅ Add real artwork images
5. ✅ Connect to real API (when ready)
6. ✅ Submit to app stores

## Resources

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation Guide](https://reactnavigation.org/)
- [AsyncStorage Documentation](https://react-native-async-storage.github.io/async-storage/)

## Need Help?

Check the README.md for more detailed information about features and architecture.

---

Happy Coding! 🎨
