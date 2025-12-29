import React from 'react';
import styles from './Keyboard.module.css';

const Keyboard = ({ onGuess, guessedLetters, disabled }) => {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

    return (
        <div className={styles.keyboardGrid}>
            {alphabet.map((char) => {
                const isGuessed = guessedLetters.has(char);
                return (
                    <button
                        key={char}
                        className={`${styles.keyBtn} ${isGuessed ? styles.disabled : ''}`}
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