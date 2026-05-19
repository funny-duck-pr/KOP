import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { SettingsProvider } from './context/SettingsContext';
import StartPage from './pages/StartPage/StartPage';
import GamePage from './pages/GamePage/GamePage';
import ConsentScreen from './components/common/ConsentScreen/ConsentScreen';
import './App.css';

function App() {
    const [hasConsented, setHasConsented] = useState(() => {
        return localStorage.getItem('hangman-consent') === 'true';
    });

    const handleAcceptConsent = () => {
        localStorage.setItem('hangman-consent', 'true');
        setHasConsented(true);
    };

    if (!hasConsented) {
        return <ConsentScreen onAccept={handleAcceptConsent} />;
    }

    return (
        <SettingsProvider>
            <div className="app-container">
                <Routes>
                    <Route path="/" element={<StartPage />} />
                    <Route path="/game/:userId" element={<GamePage />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </div>
        </SettingsProvider>
    );
}

export default App;