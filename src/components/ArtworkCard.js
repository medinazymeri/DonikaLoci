import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';

const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2;

const ArtworkCard = ({ artwork, onPress }) => {
  const { theme } = useTheme();
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <TouchableOpacity
      style={[
        styles.card,
        { backgroundColor: theme.colors.backgroundLight, borderColor: theme.colors.border },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: artwork.thumbnailUrl }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.content}>
        <Text
          style={[styles.title, { color: theme.colors.text }]}
          numberOfLines={2}
        >
          {artwork.title}
        </Text>
        <Text
          style={[styles.year, { color: theme.colors.textLight }]}
        >
          {artwork.year}
        </Text>
        <Text
          style={[styles.medium, { color: theme.colors.textLighter }]}
          numberOfLines={1}
        >
          {artwork.medium.charAt(0).toUpperCase() + artwork.medium.slice(1)}
        </Text>
        <TouchableOpacity
          style={[
            styles.favoriteButton,
            {
              backgroundColor: isFavorite(artwork.id)
                ? theme.colors.accent
                : theme.colors.border,
            },
          ]}
          onPress={() => toggleFavorite(artwork)}
        >
          <Text style={styles.favoriteIcon}>♥</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: cardWidth,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    marginBottom: 16,
  },
  image: {
    width: '100%',
    height: 200,
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  year: {
    fontSize: 12,
    marginBottom: 4,
  },
  medium: {
    fontSize: 11,
    marginBottom: 8,
  },
  favoriteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteIcon: {
    fontSize: 16,
    color: '#ffffff',
  },
});

export default ArtworkCard;
