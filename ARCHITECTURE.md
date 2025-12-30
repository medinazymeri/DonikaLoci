# Architecture & Best Practices

## Architecture Overview

The Doni Kaloci application follows a modern React Native architecture with clear separation of concerns:

```
┌─────────────────────────────────────┐
│         App.js (Root)              │
│    (All Providers & Navigation)    │
└──────────────┬──────────────────────┘
               │
       ┌───────┴─────────────┬─────────────────┬──────────────────┐
       │                     │                 │                  │
   ┌───▼────┐          ┌────▼────┐        ┌──▼────┐        ┌───▼──────┐
   │ Theme  │          │Artworks │        │Favorites │   │Language│
   │Context │          │Context  │        │Context │     │Context │
   └────────┘          └─────────┘        └────────┘        └────────┘
       │                     │                 │                  │
       └─────────────────────┼─────────────────┴──────────────────┘
                             │
                    ┌────────▼─────────┐
                    │  TabNavigator    │
                    │ (Bottom Tabs)    │
                    └────────┬─────────┘
                             │
        ┌────────┬───────┬──┴──┬────────┬─────────┐
        │        │       │     │        │         │
    ┌──▼───┐ ┌─▼───┐ ┌─▼──┐ ┌▼──┐ ┌──▼──┐ ┌───▼──┐
    │Home  │ │Port │ │Bio │ │Fav│ │Cont │ │Sett │
    │Stack │ │folio│ │    │ │or │ │act  │ │ings │
    │      │ │Stack│ │    │ │it │ │     │ │     │
    └──────┘ └─────┘ └────┘ └───┘ └─────┘ └─────┘
        │        │
    ┌───▼────┐  ┌▼──────┐
    │HomeScr │  │Portfolio
    │een     │  │Screen
    └────────┘  └───┬────┘
                    │
                ┌───▼────────┐
                │Detail Scr  │
                └────────────┘
```

## State Management

### Context API Architecture

We use React Context API for lightweight state management instead of Redux:

```javascript
// Each context has its own provider and hook
<ThemeProvider>           // Theme state
  <LanguageProvider>      // Language/i18n state
    <ArtworksProvider>    // Artwork data & filtering
      <FavoritesProvider> // Favorites management
        <App />
      </FavoritesProvider>
    </ArtworksProvider>
  </LanguageProvider>
</ThemeProvider>
```

### Benefits of This Approach
- ✅ Lightweight, no extra dependencies
- ✅ Easy to understand and maintain
- ✅ Perfect for app this size
- ✅ Easy to switch to Redux if needed

## File Organization

### Components
Components are organized by responsibility:

```
components/
├── HeroBanner.js         # Hero section component
├── ArtworkCard.js        # Single artwork display
├── ArtworkGrid.js        # Grid layout for artworks
├── FilterComponent.js    # Advanced filtering UI
├── ContactForm.js        # Form with validation
├── GalleryViewer.js      # Full-screen viewer
└── index.js              # Clean exports
```

### Screens
Screens represent full-page views:

```
screens/
├── HomeScreen.js              # Main dashboard
├── PortfolioScreen.js         # Browse all artworks
├── ArtworkDetailScreen.js     # Detailed view
├── BioScreen.js               # Artist biography
├── ContactScreen.js           # Contact form page
├── FavoritesScreen.js         # Saved artworks
├── SettingsScreen.js          # App settings
└── index.js                   # Clean exports
```

## Naming Conventions

### File Names
- **Components**: PascalCase (HeroBanner.js)
- **Screens**: PascalCase (HomeScreen.js)
- **Services**: camelCase (api.js, mockData.js)
- **Context**: PascalCase with Context suffix (ThemeContext.js)
- **Constants**: camelCase or UPPER_CASE (colors.js, CACHE_DURATION)

### React Components
```javascript
// Functional component with hooks
const ComponentName = ({ prop1, prop2 }) => {
  const { context } = useContext();
  
  return (
    <View>
      {/* JSX */}
    </View>
  );
};

export default ComponentName;
```

### Custom Hooks
```javascript
// Use "use" prefix
export const useCustomHook = () => {
  // Hook logic
};
```

## Styling Approach

### StyleSheet Usage
All screens and components use React Native's StyleSheet for optimization:

```javascript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});
```

### Theme-Based Styling
Use theme context for dynamic colors:

```javascript
const { theme } = useTheme();

<View style={{ backgroundColor: theme.colors.background }}>
  <Text style={{ color: theme.colors.text }}>Text</Text>
</View>
```

### Spacing Scale
Use consistent spacing from constants:

```javascript
import { spacing } from '../constants/spacing';

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    marginVertical: spacing.lg,
  },
});
```

## Data Flow

### Artwork Data Flow
```
mockData.js
    ↓
apiService.fetchArtworks()
    ↓
ArtworksContext (provides & caches)
    ↓
useArtworks() hook in components
    ↓
Render with filtered/searched data
```

### Favorites Data Flow
```
User taps favorite icon
    ↓
toggleFavorite() in FavoritesContext
    ↓
Update state & save to AsyncStorage
    ↓
useFavorites() hook notified
    ↓
Component re-renders with new favorite state
```

## Performance Optimization

### Code Splitting
- Each screen is in its own file
- Lazy loading via navigation
- Components are self-contained

### Memory Management
- FlatList with numColumns for optimized rendering
- Image thumbnails for list views
- Cache with TTL to prevent stale data

### Re-render Prevention
- Context memoization (useCallback, useMemo where needed)
- Separate contexts by concern (theme, artworks, favorites)
- useTheme, useArtworks as separate hooks

## Error Handling

### Try-Catch Pattern
```javascript
const loadData = async () => {
  setIsLoading(true);
  setError(null);
  try {
    const data = await apiService.fetchData();
    setData(data);
  } catch (err) {
    setError(err.message);
    console.error('Error:', err);
  } finally {
    setIsLoading(false);
  }
};
```

### User-Facing Errors
- Use Alert for important messages
- Show loading states
- Provide retry mechanisms
- Display empty states gracefully

## Testing Strategy

### Component Testing
Test components in isolation:
- Props rendering
- User interactions
- State changes

### Integration Testing
Test features end-to-end:
- Navigation flows
- Data persistence
- Context state changes

### Example
```javascript
// Mock data for testing
const mockArtwork = mockArtworks[0];

// Test component
<ArtworkCard artwork={mockArtwork} onPress={jest.fn()} />
```

## Deployment Checklist

Before building for production:

- [ ] Test on iOS device/simulator
- [ ] Test on Android device/emulator
- [ ] Test with mock data
- [ ] Verify dark mode works
- [ ] Check language switching
- [ ] Test all navigation paths
- [ ] Verify favorites persistence
- [ ] Check image loading
- [ ] Test contact form
- [ ] Remove console.log statements
- [ ] Update version in package.json
- [ ] Test offline mode

## Scalability Notes

### To Add More Features

**New Screen:**
1. Create screen in `src/screens/NewScreen.js`
2. Add navigation in `src/navigation/`
3. Import in TabNavigator or appropriate stack

**New Context:**
1. Create context in `src/context/NewContext.js`
2. Wrap App with provider
3. Use `useNewContext()` hook

**New API Endpoint:**
1. Add method to `src/services/api.js`
2. Update or create context if needed
3. Use in screens/components

### Switching to Redux

If the app grows and needs Redux:
1. Install Redux dependencies
2. Create store configuration
3. Replace contexts with Redux slices
4. Update components to use Redux hooks

## Best Practices Implemented

✅ **Single Responsibility**: Each file has one main purpose
✅ **DRY (Don't Repeat Yourself)**: Reusable components and functions
✅ **Clear Naming**: Descriptive file and function names
✅ **Type Safety**: Use consistent data structures
✅ **Error Handling**: Try-catch and user feedback
✅ **Performance**: Optimized lists and rendering
✅ **Accessibility**: Touchable areas, readable text
✅ **Maintainability**: Clean code, good organization
✅ **Documentation**: Comments where needed

## Common Patterns

### Using a Context
```javascript
const MyComponent = () => {
  const { data, loading } = useMyContext();
  
  if (loading) return <LoadingSpinner />;
  return <View>{/* render data */}</View>;
};
```

### Conditional Rendering
```javascript
{loading ? (
  <ActivityIndicator />
) : error ? (
  <ErrorMessage error={error} />
) : data.length === 0 ? (
  <EmptyState />
) : (
  <DataList data={data} />
)}
```

### Theme-Based Styling
```javascript
const { theme } = useTheme();

const dynamicStyles = {
  backgroundColor: theme.colors.background,
  color: theme.colors.text,
};
```

---

This architecture ensures the app is maintainable, scalable, and easy to understand for future developers.
