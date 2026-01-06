import { useEffect, useState } from 'react';
import { TranslationLanguage } from '@stream-io/video-react-sdk';

const LANGUAGE_SETTINGS_KEY = '@pronto/lng-settings';
const SUPPORTED_LANGUAGES = ['en', 'de', 'es', 'zh'];

const getBrowserLanguage = (): string => {
  if (typeof window === 'undefined') return 'en';
  // Get browser language and normalize (e.g., zh-CN -> zh)
  const browserLang = window.navigator.language.split('-')[0];
  // Return if supported, otherwise fallback to 'en'
  return SUPPORTED_LANGUAGES.includes(browserLang) ? browserLang : 'en';
};

export const useLanguage = () => {
  const [language, setLanguage] = useState<string>(
    () => getStoredLanguage() || getBrowserLanguage(),
  );

  useEffect(() => {
    storeLanguage(language);
  }, [language]);

  return {
    language,
    fallbackLanguage: 'en',
    setLanguage,
  };
};

const storeLanguage = (lng: TranslationLanguage) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LANGUAGE_SETTINGS_KEY, lng);
  } catch (e) {
    console.warn(`Language couldn't be stored`, e);
  }
};

const getStoredLanguage = () => {
  if (typeof window === 'undefined') return;
  try {
    return window.localStorage.getItem(LANGUAGE_SETTINGS_KEY);
  } catch (e) {
    console.warn(`Language couldn't be retrieved`, e);
  }
};
