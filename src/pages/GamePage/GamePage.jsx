import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import HangmanFigure from '../../components/game/HangmanFigure/HangmanFigure';
import WordDisplay from '../../components/game/WordDisplay/WordDisplay';
import Keyboard from '../../components/game/Keyboard/Keyboard';
import Modal from '../../components/common/Modal/Modal';
import Button from '../../components/common/Button/Button';
import { useHangman } from '../../hooks/useHangman';
import { useSettings } from '../../context/SettingsContext';
import './GamePage.css';

const GamePage = () => {
    const { userId } = useParams();
    const navigate = useNavigate();
    const { settings } = useSettings();

    const {
        targetWord, guessedLetters, mistakes, maxMistakes,
        isWinner, isLoser, guessLetter, startNewGame
    } = useHangman(settings);

    const isGameOver = isWinner || isLoser;

    const handleGoHome = () => {
        navigate('/');
    };

    return (
        <div className="page game-page">
            <div style={{position: 'absolute', top: 10, right: 10, opacity: 0.5}}>
                Гравець: {userId}
            </div>

            <div className="game-top">
                <HangmanFigure mistakes={mistakes} maxMistakes={maxMistakes} />
            </div>

            <div className="game-middle">
                <WordDisplay word={targetWord} guessedLetters={guessedLetters} />
            </div>

            <div className="game-bottom">
                <Keyboard
                    onGuess={guessLetter}
                    guessedLetters={guessedLetters}
                    disabled={isGameOver}
                />
            </div>

            <Modal isOpen={isGameOver}>
                <div className="result-modal-content" style={{ padding: '30px', textAlign: 'center', minWidth: '300px' }}>
                    <h2>{isWinner ? "Перемога! 🎉" : "Поразка 💀"}</h2>
                    <p>Слово було: <strong style={{ color: '#646cff' }}>{targetWord}</strong></p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
                        <Button onClick={startNewGame}>Наступний раунд</Button>
                        <Button variant="secondary" onClick={handleGoHome}>Головне меню</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default GamePage;