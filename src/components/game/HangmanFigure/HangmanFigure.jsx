import React from 'react';
import './HangmanFigure.css';

const HangmanFigure = ({ mistakes = 0 }) =>
{
    return (
        <div className="hangman-container">
            <div className="drawing-area">
                {/* Тут буде малюватися шибениця. Поки що текст-заглушка */}
                <p>Hangman Drawing Placeholder</p>
                <p>Mistakes: {mistakes}/6</p>
            </div>
        </div>
    );
};

export default HangmanFigure;