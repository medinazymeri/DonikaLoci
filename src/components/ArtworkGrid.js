import React from 'react';
import { View, StyleSheet, FlatList, Text } from 'react-native';
import ArtworkCard from './ArtworkCard';
import { useTheme } from '../context/ThemeContext';

const ArtworkGrid = ({ artworks, onArtworkPress }) => {
  const { theme } = useTheme();

  const renderItem = ({ item }) => (
    <ArtworkCard artwork={item} onPress={() => onArtworkPress(item)} />
  );

  if (artworks.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={[styles.emptyText, { color: theme.colors.textLight }]}>
          No artworks found
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={artworks}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        scrollEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  row: {
    justifyContent: 'space-between',
  },
  emptyContainer: {
    padding: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    fontStyle: 'italic',
  },
});

export default ArtworkGrid;
