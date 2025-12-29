import React, { useState } from 'react';
import { SettingsProvider } from './context/SettingsContext';
import StartPage from './pages/StartPage/StartPage';
import GamePage from './pages/GamePage/GamePage';
import './App.css';

function App() {
    const [currentView, setCurrentView] = useState('start');

    return (
        <SettingsProvider>
            <div className="app-container">
                {currentView === 'start' && (
                    <StartPage onStart={() => setCurrentView('game')} />
                )}

                {currentView === 'game' && (
                    <GamePage onGoHome={() => setCurrentView('start')} />
                )}
            </div>
        </SettingsProvider>
    );
}

export default App;