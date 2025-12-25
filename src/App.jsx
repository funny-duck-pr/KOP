import React, { useState } from 'react';
import StartPage from './pages/StartPage/StartPage';
import GamePage from './pages/GamePage/GamePage';
import ResultPage from './pages/ResultPage/ResultPage';
import './App.css';

function App()
{
    const [currentView, setCurrentView] = useState('start');
    const [isWinner, setIsWinner] = useState(false);
    const [lastWord, setLastWord] = useState('');

    const handleStartGame = () =>
    {
        setCurrentView('game');
    };

    const handleEndGame = (winStatus, word) =>
    {
        setIsWinner(winStatus);
        setLastWord(word);
        setCurrentView('result');
    };

    const handleRestart = () =>
    {
        setCurrentView('game');
    };

    const handleBackToMenu = () =>
    {
        setCurrentView('start');
    };

    return (
        <div className="app-container">
            {currentView === 'start' && (
                <StartPage onStart={handleStartGame} />
            )}

            {currentView === 'game' && (
                <GamePage onEndGame={handleEndGame} />
            )}

            {currentView === 'result' && (
                <ResultPage
                    isWinner={isWinner}
                    word={lastWord}
                    onRestart={handleRestart}
                    onGoHome={handleBackToMenu}
                />
            )}
        </div>
    );
}

export default App;