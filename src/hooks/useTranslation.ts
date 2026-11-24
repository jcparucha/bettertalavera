import { useTranslation as useI18nTranslation } from 'react-i18next';

type NameSpace = 'common' | 'history' | 'statistics';

export const useTranslation = (ns?: NameSpace) => {
  const { t, i18n } = useI18nTranslation(ns);

  return {
    t,
    i18n,
    currentLanguage: i18n.language,
    changeLanguage: i18n.changeLanguage,
  };
};
