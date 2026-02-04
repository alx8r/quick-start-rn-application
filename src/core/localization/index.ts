import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { en, ru, ar } from 'localization/languages';

type LanguageType = {
  label: string;
  value: string;
};

export const languages = [
  {
    label: 'English',
    value: 'en',
  },
  {
    label: 'Русский',
    value: 'ru',
  },
  {
    label: 'العربية',
    value: 'ar',
  },
];

export const defaultLanguage: LanguageType = languages[0];

export const resources = {
  en,
  ru,
  ar,
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: defaultLanguage.value,
    compatibilityJSON: 'v4',
  })
  .catch(() => {});

export default { i18n };
