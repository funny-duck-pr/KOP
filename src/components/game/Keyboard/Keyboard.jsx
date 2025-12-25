import React from 'react';
import './Keyboard.css';

const Keyboard = ({ onGuess, guessedLetters, disabled }) =>
{
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

    return (
        <div className="keyboard-grid">
            {alphabet.map((char) =>
            {
                const isGuessed = guessedLetters.has(char);
                return (
                    <button
                        key={char}
                        className={`key-btn ${isGuessed ? 'disabled' : ''}`}
                        onClick={() => onGuess(char)}
                        disabled={isGuessed || disabled}
                    >
                        {char}
                    </button>
                );
            })}
        </div>
    );
};

export default Keyboard;