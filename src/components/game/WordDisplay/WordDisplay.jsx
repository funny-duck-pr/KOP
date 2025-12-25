import React from 'react';
import './WordDisplay.css';

const WordDisplay = ({ word, guessedLetters }) => {
    return (
        <div className="word-display">
            {word.split('').map((letter, index) =>
            {
                const isGuessed = guessedLetters.has(letter);
                return (
                    <span key={index} className={`letter-slot ${isGuessed ? 'guessed' : ''}`}>
            {isGuessed ? letter : ''}
          </span>
                );
            })}
        </div>
    );
};

export default WordDisplay;