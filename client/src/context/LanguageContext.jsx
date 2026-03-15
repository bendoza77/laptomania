import { createContext, useContext } from "react";
import { useTranslation } from "react-i18next";

const LANGUAGE_KEY = "laptomania-lang";

const LanguageContext = createContext();

const LanguageProvider = ({ children }) => {
  const { t, i18n } = useTranslation();

  const value = {
    language: i18n.language,
    setLanguage: (lng) => {
      i18n.changeLanguage(lng);
      localStorage.setItem(LANGUAGE_KEY, lng);
    },
    availableLanguages: ["en", "ka"],
    t,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

const useLanguage = () => useContext(LanguageContext);

export { LanguageProvider, useLanguage };
