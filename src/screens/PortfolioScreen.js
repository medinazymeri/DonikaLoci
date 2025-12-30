import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Text,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useArtworks } from '../context/ArtworksContext';
import { ArtworkGrid, FilterComponent } from '../components';

const PortfolioScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const {
    filteredArtworks,
    isLoading,
    selectedFilters,
    setFilter,
    clearFilters,
    searchArtworks,
  } = useArtworks();

  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (text) => {
    setSearchQuery(text);
    searchArtworks(text);
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
          Portfolio
        </Text>
        <Text style={[styles.headerSubtitle, { color: theme.colors.textLight }]}>
          Explore the complete collection of artworks
        </Text>
      </View>

      {/* Search Bar */}
      <View
        style={[
          styles.searchContainer,
          { backgroundColor: theme.colors.backgroundLight },
        ]}
      >
        <TextInput
          style={[
            styles.searchInput,
            {
              backgroundColor: theme.colors.background,
              color: theme.colors.text,
              borderColor: theme.colors.border,
            },
          ]}
          placeholder={t('common.search')}
          placeholderTextColor={theme.colors.textLighter}
          value={searchQuery}
          onChangeText={handleSearch}
        />
      </View>

      {/* Filter Component */}
      <FilterComponent
        selectedFilters={selectedFilters}
        onFilterChange={setFilter}
        onClear={clearFilters}
      />

      {/* Artwork Grid */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {isLoading ? (
          <ActivityIndicator
            size="large"
            color={theme.colors.accent}
            style={styles.loader}
          />
        ) : (
          <ArtworkGrid
            artworks={filteredArtworks}
            onArtworkPress={(artwork) =>
              navigation.navigate('ArtworkDetail', { artwork })
            }
          />
        )}
      </ScrollView>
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
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  scrollContent: {
    flexGrow: 1,
  },
  loader: {
    marginVertical: 32,
  },
});

export default PortfolioScreen;
