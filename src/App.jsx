import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { SettingsProvider } from './context/SettingsContext';
import StartPage from './pages/StartPage/StartPage';
import GamePage from './pages/GamePage/GamePage';
import './App.css';

function App()
{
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