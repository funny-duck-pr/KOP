import React from 'react';
import './WordDisplay.css';

const WordDisplay = () =>
{
    const word = ['R', 'E', 'A', 'C', 'T'];

    return (
        <div className="word-display">
            {word.map((letter, index) => (
                <span key={index} className="letter-slot">
          {/* У майбутньому тут буде умова: відгадано чи ні */}
                    {index === 2 ? letter : '_'}
        </span>
            ))}
        </div>
    );
};

export default WordDisplay;