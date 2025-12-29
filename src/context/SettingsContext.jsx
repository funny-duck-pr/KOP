import React, { createContext, useContext, useState, useEffect } from 'react';
const SettingsContext = createContext();
export const useSettings = () => useContext(SettingsContext);
export const SettingsProvider = ({ children }) => {
    // Початкові налаштування
    const defaultSettings = {
        difficulty: 'medium',
        maxMistakes: 6,
        userName: 'Player',
    };

    const [settings, setSettings] = useState(() => {
        const saved = localStorage.getItem('hangman-settings');
        return saved ? JSON.parse(saved) : defaultSettings;
    });

    useEffect(() => {
        localStorage.setItem('hangman-settings', JSON.stringify(settings));
    }, [settings]);

    const updateSettings = (newSettings) => {
        setSettings((prev) => ({ ...prev, ...newSettings }));
    };

    return (
        <SettingsContext.Provider value={{ settings, updateSettings }}>
            {children}
        </SettingsContext.Provider>
    );
};