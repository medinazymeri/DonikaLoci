import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';
import I18n from 'i18n-js';
import { en, sq } from '../i18n/translations';

I18n.translations = {
  en,
  sq,
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [locale, setLocale] = useState('en');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadLanguage();
  }, []);

  useEffect(() => {
    I18n.locale = locale;
  }, [locale]);

  const loadLanguage = async () => {
    try {
      const savedLocale = await AsyncStorage.getItem('language');
      if (savedLocale) {
        setLocale(savedLocale);
      } else {
        const deviceLocale = Localization.getLocales()[0].languageCode;
        const lang = deviceLocale === 'sq' ? 'sq' : 'en';
        setLocale(lang);
      }
    } catch (error) {
      console.error('Error loading language:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const setLanguage = async (lang) => {
    try {
      setLocale(lang);
      await AsyncStorage.setItem('language', lang);
    } catch (error) {
      console.error('Error saving language:', error);
    }
  };

  const t = (key) => I18n.t(key);

  const value = {
    locale,
    setLanguage,
    t,
    isLoading,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
