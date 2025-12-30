import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import { GalleryViewer } from '../components';

const ArtworkDetailScreen = ({ route, navigation }) => {
  const { theme } = useTheme();
  const { artwork } = route.params;
  const [selectedArtwork, setSelectedArtwork] = useState(artwork);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <GalleryViewer
        artwork={selectedArtwork}
        onClose={() => navigation.goBack()}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default ArtworkDetailScreen;
