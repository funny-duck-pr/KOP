import React, { useEffect } from 'react';
import HangmanFigure from '../../components/game/HangmanFigure/HangmanFigure';
import WordDisplay from '../../components/game/WordDisplay/WordDisplay';
import Keyboard from '../../components/game/Keyboard/Keyboard';
import { useHangman } from '../../hooks/useHangman';
import './GamePage.css';

const GamePage = ({ onEndGame }) =>
{
    const
        {
        targetWord,
        guessedLetters,
        mistakes,
        guessLetter,
        isWinner,
        isLoser
    } = useHangman();

    useEffect(() =>
    {
        if (isWinner)
        {
            const timer = setTimeout(() => onEndGame(true, targetWord), 500);
            return () => clearTimeout(timer);
        }
        if (isLoser)
        {
            const timer = setTimeout(() => onEndGame(false, targetWord), 500);
            return () => clearTimeout(timer);
        }
    }, [isWinner, isLoser, onEndGame, targetWord]);

    return (
        <div className="page game-page">
            <div className="game-top">
                <HangmanFigure mistakes={mistakes} />
            </div>

            <div className="game-middle">
                <WordDisplay word={targetWord} guessedLetters={guessedLetters} />
            </div>

            <div className="game-bottom">
                <Keyboard
                    onGuess={guessLetter}
                    guessedLetters={guessedLetters}
                    disabled={isWinner || isLoser}
                />
            </div>
        </div>
    );
};

export default GamePage;