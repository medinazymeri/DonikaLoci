import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

const { width } = Dimensions.get('window');

const HeroBanner = ({ onPress, imageUrl }) => {
  const { theme } = useTheme();
  const { t } = useLanguage();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <ImageBackground
        source={{ uri: imageUrl || 'https://via.placeholder.com/500x300?text=Hero' }}
        style={styles.image}
        resizeMode="cover"
      >
        <View style={[styles.overlay, { backgroundColor: theme.colors.overlay }]} />
        <View style={styles.content}>
          <Text style={[styles.title, { color: theme.colors.textInverse }]}>
            {t('home.title')}
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.textInverse }]}>
            {t('home.subtitle')}
          </Text>
          <TouchableOpacity
            style={[styles.ctaButton, { backgroundColor: theme.colors.secondary }]}
            onPress={onPress}
          >
            <Text style={[styles.ctaText, { color: theme.colors.primary }]}>
              {t('home.explore')}
            </Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width,
    height: 400,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    zIndex: 1,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 24,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  ctaButton: {
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
  },
  ctaText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default HeroBanner;
