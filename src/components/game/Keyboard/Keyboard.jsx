import React from 'react';
import './Keyboard.css';

const Keyboard = () =>
{
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

    return (
        <div className="keyboard-grid">
            {alphabet.map((char) => (
                <button key={char} className="key-btn">
                    {char}
                </button>
            ))}
        </div>
    );
};

export default Keyboard;