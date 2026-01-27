import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { en, ru } from 'localization/languages';

const DEFAULT_LANGUAGE: string = 'en';

export const resources = {
  en,
  ru,
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: DEFAULT_LANGUAGE,
    compatibilityJSON: 'v3',
  })
  .catch(() => {});

export default { i18n };
