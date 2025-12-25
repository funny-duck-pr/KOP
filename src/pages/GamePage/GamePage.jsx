import React from 'react';
import HangmanFigure from '../../components/game/HangmanFigure/HangmanFigure';
import WordDisplay from '../../components/game/WordDisplay/WordDisplay';
import Keyboard from '../../components/game/Keyboard/Keyboard';
import './GamePage.css';

const GamePage = ({ onEndGame }) =>
{
    return (
        <div className="page game-page">
            <div className="game-top">
                <HangmanFigure />
            </div>

            <div className="game-middle">
                <WordDisplay />
            </div>

            <div className="game-bottom">
                <Keyboard />
            </div>

            {/* Тимчасова кнопка для тестування переходу на ResultPage */}
            <button
                style={{marginTop: '20px', opacity: 0.5}}
                onClick={() => onEndGame(true)}
            >
                (Dev: Win Game)
            </button>
        </div>
    );
};

export default GamePage;