import React from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Text,
  FlatList,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import { ArtworkGrid } from '../components';

const FavoritesScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const { favorites } = useFavorites();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
          Favorites
        </Text>
        <Text style={[styles.headerSubtitle, { color: theme.colors.textLight }]}>
          Your saved artworks collection
        </Text>
      </View>

      {favorites.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyIcon, { color: theme.colors.textLighter }]}>
            ♡
          </Text>
          <Text style={[styles.emptyText, { color: theme.colors.textLight }]}>
            No favorite artworks yet
          </Text>
          <Text
            style={[
              styles.emptySubtext,
              { color: theme.colors.textLighter },
            ]}
          >
            Tap the heart icon on artworks to save them here
          </Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <ArtworkGrid
            artworks={favorites}
            onArtworkPress={(artwork) =>
              navigation.navigate('ArtworkDetail', { artwork })
            }
          />
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
  },
  scrollContent: {
    flexGrow: 1,
    paddingVertical: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default FavoritesScreen;
