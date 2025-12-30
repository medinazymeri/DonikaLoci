import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  ScrollView,
  Modal,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { ARTWORK_MEDIUMS, ARTWORK_CATEGORIES } from '../constants';

const FilterComponent = ({ selectedFilters, onFilterChange, onClear }) => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const [modalVisible, setModalVisible] = useState(false);

  const FilterTag = ({ label, isActive, onPress }) => (
    <TouchableOpacity
      style={[
        styles.filterTag,
        {
          backgroundColor: isActive ? theme.colors.accent : theme.colors.border,
          borderColor: theme.colors.border,
        },
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.filterTagText,
          { color: isActive ? '#fff' : theme.colors.text },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.backgroundLight }]}>
      <TouchableOpacity
        style={[styles.filterButton, { backgroundColor: theme.colors.primary }]}
        onPress={() => setModalVisible(true)}
      >
        <Text style={[styles.filterButtonText, { color: theme.colors.textInverse }]}>
          {t('portfolio.filter')}
        </Text>
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View
          style={[styles.modalContainer, { backgroundColor: theme.colors.background }]}
        >
          <View
            style={[styles.modalHeader, { borderBottomColor: theme.colors.border }]}
          >
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>
              {t('portfolio.filter')}
            </Text>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={[styles.closeButton, { color: theme.colors.accent }]}>
                ✕
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            {/* Medium Filter */}
            <View style={styles.filterSection}>
              <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                {t('filter.medium')}
              </Text>
              <View style={styles.tagsContainer}>
                {ARTWORK_MEDIUMS.map(medium => (
                  <FilterTag
                    key={medium}
                    label={t(`filter.${medium}`)}
                    isActive={selectedFilters.medium === medium}
                    onPress={() =>
                      onFilterChange(
                        'medium',
                        selectedFilters.medium === medium ? null : medium
                      )
                    }
                  />
                ))}
              </View>
            </View>

            {/* Category Filter */}
            <View style={styles.filterSection}>
              <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                {t('filter.category')}
              </Text>
              <View style={styles.tagsContainer}>
                {ARTWORK_CATEGORIES.map(category => (
                  <FilterTag
                    key={category}
                    label={t(`filter.${category}`)}
                    isActive={selectedFilters.category === category}
                    onPress={() =>
                      onFilterChange(
                        'category',
                        selectedFilters.category === category ? null : category
                      )
                    }
                  />
                ))}
              </View>
            </View>

            {/* Clear Button */}
            <TouchableOpacity
              style={[styles.clearButton, { borderColor: theme.colors.accent }]}
              onPress={() => {
                onClear();
                setModalVisible(false);
              }}
            >
              <Text style={[styles.clearButtonText, { color: theme.colors.accent }]}>
                {t('filter.clear')}
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    paddingTop: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  closeButton: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  modalContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  filterSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterTag: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
  },
  filterTagText: {
    fontSize: 12,
    fontWeight: '500',
  },
  clearButton: {
    paddingVertical: 12,
    borderWidth: 1,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 12,
  },
  clearButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
});

export default FilterComponent;
