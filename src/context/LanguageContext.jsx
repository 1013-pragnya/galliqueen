import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations, LANGUAGES } from '../i18n/translations';

const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

export function LanguageProvider({ children }) {
    const [language, setLanguageState] = useState(() => {
        try {
            return localStorage.getItem('gq_language') || 'en';
        } catch {
            return 'en';
        }
    });

    const setLanguage = (lang) => {
        setLanguageState(lang);
        try {
            localStorage.setItem('gq_language', lang);
        } catch {
            // localStorage not available
        }
    };

    const t = (key) => {
        return translations[language]?.[key] || translations.en?.[key] || key;
    };

    const value = {
        language,
        setLanguage,
        t,
        languages: LANGUAGES,
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}
