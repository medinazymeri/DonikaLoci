import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Text,
  Image,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { apiService } from '../services/api';
import { mockArtist } from '../services/mockData';

const BioScreen = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const [artist, setArtist] = useState(mockArtist);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadArtistBio();
  }, []);

  const loadArtistBio = async () => {
    try {
      const data = await apiService.fetchArtistBio();
      setArtist(data);
    } catch (error) {
      console.error('Error loading artist bio:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: theme.colors.background }]}
      >
        <ActivityIndicator
          size="large"
          color={theme.colors.accent}
          style={styles.loader}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Image */}
        <Image
          source={{ uri: artist.profileImage }}
          style={styles.profileImage}
          resizeMode="cover"
        />

        {/* Artist Info */}
        <View style={styles.infoContainer}>
          <Text style={[styles.name, { color: theme.colors.text }]}>
            {artist.name}
          </Text>
          <Text style={[styles.title, { color: theme.colors.accent }]}>
            {artist.title}
          </Text>

          {/* Biography */}
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            {t('bio.title')}
          </Text>
          <Text style={[styles.bio, { color: theme.colors.textLight }]}>
            {artist.bio}
          </Text>

          {/* Birth Info */}
          <View style={styles.bioItem}>
            <Text style={[styles.bioLabel, { color: theme.colors.textLight }]}>
              {t('bio.born')}
            </Text>
            <Text style={[styles.bioValue, { color: theme.colors.text }]}>
              {artist.birthYear}, {artist.birthPlace}
            </Text>
          </View>

          {/* Education Timeline */}
          {artist.education && artist.education.length > 0 && (
            <View style={styles.timelineSection}>
              <Text
                style={[
                  styles.sectionTitle,
                  { color: theme.colors.text },
                ]}
              >
                {t('bio.timeline')}
              </Text>
              {artist.education.map((item, index) => (
                <View key={index} style={styles.timelineItem}>
                  <Text style={[styles.timelineYear, { color: theme.colors.secondary }]}>
                    {item.year}
                  </Text>
                  <Text
                    style={[
                      styles.timelineText,
                      { color: theme.colors.textLight },
                    ]}
                  >
                    {item.institution}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {/* Awards */}
          {artist.awards && artist.awards.length > 0 && (
            <View style={styles.awardSection}>
              <Text
                style={[
                  styles.sectionTitle,
                  { color: theme.colors.text },
                ]}
              >
                {t('bio.awards')}
              </Text>
              {artist.awards.map((award, index) => (
                <View key={index} style={styles.awardItem}>
                  <Text style={[styles.awardYear, { color: theme.colors.accent }]}>
                    {award.year}
                  </Text>
                  <Text
                    style={[
                      styles.awardTitle,
                      { color: theme.colors.text },
                    ]}
                  >
                    {award.title}
                  </Text>
                </View>
              ))}
            </View>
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
    paddingBottom: 32,
  },
  loader: {
    marginVertical: 32,
  },
  profileImage: {
    width: '100%',
    height: 300,
  },
  infoContainer: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  name: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontStyle: 'italic',
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 24,
    marginBottom: 12,
  },
  bio: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 24,
  },
  bioItem: {
    marginBottom: 16,
  },
  bioLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  bioValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  timelineSection: {
    marginTop: 16,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 16,
    paddingLeft: 12,
    borderLeftWidth: 2,
    borderLeftColor: '#c49a6c',
  },
  timelineYear: {
    fontSize: 12,
    fontWeight: 'bold',
    minWidth: 40,
    marginRight: 16,
  },
  timelineText: {
    fontSize: 13,
    flex: 1,
  },
  awardSection: {
    marginTop: 16,
  },
  awardItem: {
    marginBottom: 12,
  },
  awardYear: {
    fontSize: 11,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  awardTitle: {
    fontSize: 13,
  },
});

export default BioScreen;
