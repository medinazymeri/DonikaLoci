import React from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

const SettingsScreen = () => {
  const { theme, isDark, toggleTheme } = useTheme();
  const { locale, setLanguage, t } = useLanguage();

  const SettingsItem = ({ label, children }) => (
    <View
      style={[
        styles.settingItem,
        { borderBottomColor: theme.colors.border },
      ]}
    >
      <Text style={[styles.settingLabel, { color: theme.colors.text }]}>
        {label}
      </Text>
      {children}
    </View>
  );

  const LanguageButton = ({ lang, label }) => (
    <TouchableOpacity
      style={[
        styles.languageButton,
        {
          backgroundColor:
            locale === lang ? theme.colors.accent : theme.colors.border,
        },
      ]}
      onPress={() => setLanguage(lang)}
    >
      <Text
        style={[
          styles.languageButtonText,
          {
            color: locale === lang ? '#fff' : theme.colors.text,
          },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
          Settings
        </Text>
        <Text style={[styles.headerSubtitle, { color: theme.colors.textLight }]}>
          Customize your experience
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Appearance Section */}
        <View style={[styles.section, { backgroundColor: theme.colors.backgroundLight }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Appearance
            </Text>
            <Text style={[styles.sectionDescription, { color: theme.colors.textLighter }]}>
              Adjust visual preferences
            </Text>
          </View>
          <SettingsItem label={t('common.darkMode')}>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{
                false: theme.colors.border,
                true: theme.colors.accent,
              }}
              thumbColor={isDark ? theme.colors.secondary : '#f4f3f4'}
            />
          </SettingsItem>
        </View>

        {/* Language Section */}
        <View style={[styles.section, { backgroundColor: theme.colors.backgroundLight }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Language
            </Text>
            <Text style={[styles.sectionDescription, { color: theme.colors.textLighter }]}>
              Select your preferred language
            </Text>
          </View>
          <SettingsItem label={t('common.language')}>
            <View style={styles.languageContainer}>
              <LanguageButton lang="en" label="English" />
              <LanguageButton lang="sq" label="Shqip" />
            </View>
          </SettingsItem>
        </View>

        {/* About Section */}
        <View style={[styles.section, { backgroundColor: theme.colors.backgroundLight }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              About
            </Text>
            <Text style={[styles.sectionDescription, { color: theme.colors.textLighter }]}>
              App information
            </Text>
          </View>
          <View style={[styles.settingItem, { borderBottomColor: theme.colors.border }]}>
            <Text style={[styles.settingLabel, { color: theme.colors.text }]}>
              App Version
            </Text>
            <Text style={[styles.settingValue, { color: theme.colors.textLight }]}>
              1.0.0
            </Text>
          </View>
          <View style={styles.settingItem}>
            <Text style={[styles.settingLabel, { color: theme.colors.text }]}>
              Artist
            </Text>
            <Text style={[styles.settingValue, { color: theme.colors.textLight }]}>
              Doni Kaloci
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.infoSection}>
          <Text style={[styles.infoText, { color: theme.colors.textLight }]}>
            Doni Kaloci v1.0.0
          </Text>
          <Text style={[styles.infoText, { color: theme.colors.textLighter }]}>
            © 2024 - All rights reserved
          </Text>
        </View>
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
  scrollContent: {
    paddingVertical: 16,
  },
  section: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 8,
    paddingVertical: 8,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  sectionDescription: {
    fontSize: 12,
    marginTop: 4,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  settingValue: {
    fontSize: 14,
  },
  languageContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  languageButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  languageButtonText: {
    fontSize: 12,
    fontWeight: '600',
  },
  infoSection: {
    marginTop: 48,
    paddingVertical: 16,
    alignItems: 'center',
  },
  infoText: {
    fontSize: 12,
    marginBottom: 4,
  },
});

export default SettingsScreen;
