// src/i18n/i18n.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { I18nManager } from 'react-native';
import RNRestart from 'react-native-restart';

// Import translation files
import enTranslations from './locales/en.json';
import arTranslations from './locales/ar.json';

const STORAGE_KEY = '@app_language';

   const RTL_LANGUAGES = ['ar', 'he', 'fa', 'ur'];
   
   const isRTLLanguage = (languageCode: string): boolean => {
     return RTL_LANGUAGES.includes(languageCode);
   };

// Language detection plugin
const languageDetector = {
  type: 'languageDetector' as const,
  async: true,
  detect: async (callback: (lng: string) => void) => {
    try {
      const savedLanguage = await AsyncStorage.getItem(STORAGE_KEY);
      const deviceLanguage = I18nManager.isRTL ? 'ar' : 'en';
      callback(savedLanguage || deviceLanguage);
    } catch (error) {
      console.log('Error reading language from storage:', error);
      callback('en'); // fallback to English
    }
  },
  init: () => {},
  cacheUserLanguage: async (lng: string) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, lng);
    } catch (error) {
      console.log('Error saving language to storage:', error);
    }
  },
};

const resources = {
  en: {
    translation: enTranslations,
  },
  ar: {
    translation: arTranslations,
  },
};

i18n
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: __DEV__, // Enable debug in development
    
    // Interpolation settings
    interpolation: {
      escapeValue: false, // React already does escaping
    },
    
    // React-specific settings
    react: {
      useSuspense: false, // Disable suspense to prevent loading issues
    },
    
    // Language switching without app restart
    cleanCode: true,
    
    // Namespace settings (optional, for organizing translations)
    defaultNS: 'translation',
    ns: ['translation'],
    
    // Additional settings for better performance
    load: 'languageOnly', // Load only language, not region-specific
    preload: ['en', 'ar'], // Preload both languages
    
    // Key separator (use false if you want to use keys like 'button.save')
    keySeparator: '.',
    nsSeparator: ':',
  });

// Function to change language without app restart
export const changeLanguage = async (languageCode: 'en' | 'ar') => {
  try {
    // Change i18n language
    await i18n.changeLanguage(languageCode);
    
    // Update RTL setting based on language
    const isRTL = isRTLLanguage(languageCode);
    
    // Only restart if RTL setting needs to change
    if (I18nManager.isRTL !== isRTL) {
      I18nManager.allowRTL(true);
      I18nManager.forceRTL(isRTL);
      
      // For RTL changes, we need to restart the app
      // This is a React Native limitation for RTL switching
      RNRestart.Restart();
    }
    
    // Save language preference
    await AsyncStorage.setItem(STORAGE_KEY, languageCode);
    
    return true;
  } catch (error) {
    console.error('Error changing language:', error);
    return false;
  }
};

// Function to get current language
export const getCurrentLanguage = (): string => {
  return i18n.language;
};

// Function to get available languages
export const getAvailableLanguages = () => {
  return Object.keys(resources);
};

export default i18n;