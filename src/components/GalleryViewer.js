import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  Image,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import * as Sharing from 'expo-sharing';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../context/FavoritesContext';

const { width } = Dimensions.get('window');

const GalleryViewer = ({ artwork, onClose }) => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();

  const handleShare = async () => {
    try {
      await Sharing.shareAsync(artwork.imageUrl, {
        mimeType: 'image/*',
        message: `Check out this artwork by Doni Kaloci: ${artwork.title}`,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const isFav = isFavorite(artwork.id);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Close Button */}
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={[styles.closeIcon, { color: theme.colors.text }]}>✕</Text>
        </TouchableOpacity>

        {/* Image */}
        <Image
          source={{ uri: artwork.imageUrl }}
          style={styles.image}
          resizeMode="contain"
        />

        {/* Details */}
        <View style={styles.detailsContainer}>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            {artwork.title}
          </Text>

          <View style={styles.metaContainer}>
            <Text style={[styles.metaLabel, { color: theme.colors.textLight }]}>
              {artwork.year}
            </Text>
            <Text style={[styles.metaDot, { color: theme.colors.textLight }]}>•</Text>
            <Text style={[styles.metaLabel, { color: theme.colors.textLight }]}>
              {artwork.medium.charAt(0).toUpperCase() + artwork.medium.slice(1)}
            </Text>
            <Text style={[styles.metaDot, { color: theme.colors.textLight }]}>•</Text>
            <Text style={[styles.metaLabel, { color: theme.colors.textLight }]}>
              {artwork.dimensions}
            </Text>
          </View>

          {artwork.category && (
            <View
              style={[
                styles.categoryTag,
                { backgroundColor: theme.colors.accent + '20' },
              ]}
            >
              <Text
                style={[styles.categoryText, { color: theme.colors.accent }]}
              >
                {artwork.category}
              </Text>
            </View>
          )}

          <Text
            style={[styles.description, { color: theme.colors.text }]}
          >
            {artwork.description}
          </Text>

          {artwork.priceRange && (
            <View style={styles.priceContainer}>
              <Text
                style={[styles.priceLabel, { color: theme.colors.textLight }]}
              >
                Price Range
              </Text>
              <Text style={[styles.priceValue, { color: theme.colors.secondary }]}>
                {artwork.priceRange}
              </Text>
            </View>
          )}

          {artwork.exhibitionHistory &&
            artwork.exhibitionHistory.length > 0 && (
              <View style={styles.exhibitionContainer}>
                <Text
                  style={[styles.sectionTitle, { color: theme.colors.text }]}
                >
                  Exhibition History
                </Text>
                {artwork.exhibitionHistory.map((exhibition, index) => (
                  <Text
                    key={index}
                    style={[styles.exhibitionItem, { color: theme.colors.textLight }]}
                  >
                    • {exhibition}
                  </Text>
                ))}
              </View>
            )}
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View
        style={[
          styles.actionBar,
          { backgroundColor: theme.colors.backgroundLight, borderTopColor: theme.colors.border },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.actionButton,
            {
              backgroundColor: isFav ? theme.colors.accent : theme.colors.border,
            },
          ]}
          onPress={() => toggleFavorite(artwork)}
        >
          <Text style={styles.actionIcon}>♥</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: theme.colors.secondary }]}
          onPress={handleShare}
        >
          <Text style={styles.actionIcon}>↗</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 80,
  },
  closeButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 10,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIcon: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  image: {
    width: width,
    height: 400,
  },
  detailsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  metaLabel: {
    fontSize: 12,
  },
  metaDot: {
    marginHorizontal: 6,
  },
  categoryTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginBottom: 12,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 16,
  },
  priceContainer: {
    marginBottom: 16,
  },
  priceLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  priceValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  exhibitionContainer: {
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  exhibitionItem: {
    fontSize: 12,
    marginBottom: 4,
    lineHeight: 18,
  },
  actionBar: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  actionButton: {
    flex: 1,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    marginHorizontal: 6,
  },
  actionIcon: {
    fontSize: 24,
  },
});

export default GalleryViewer;
