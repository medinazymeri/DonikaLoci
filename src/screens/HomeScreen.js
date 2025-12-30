import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useArtworks } from '../context/ArtworksContext';
import { HeroBanner, ArtworkGrid } from '../components';
import { mockArtworks } from '../services/mockData';

const HomeScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const { artworks, isLoading, refetch } = useArtworks();

  useEffect(() => {
    // Refresh on mount
    refetch();
  }, []);

  const featuredArtworks = artworks.slice(0, 2) || mockArtworks.slice(0, 2);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Banner */}
        <HeroBanner
          onPress={() => navigation.navigate('Portfolio')}
          imageUrl={featuredArtworks[0]?.imageUrl}
        />

        {/* Featured Works Section */}
        <View style={styles.sectionContainer}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Featured Works
          </Text>
          {isLoading ? (
            <ActivityIndicator
              size="large"
              color={theme.colors.accent}
              style={styles.loader}
            />
          ) : (
            <ArtworkGrid
              artworks={featuredArtworks}
              onArtworkPress={(artwork) =>
                navigation.navigate('ArtworkDetail', { artwork })
              }
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  sectionContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  loader: {
    marginVertical: 32,
  },
});

export default HomeScreen;
