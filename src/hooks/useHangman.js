import { useState, useCallback, useEffect } from 'react';

const WORDS_DB = {
    easy: ['CAT', 'DOG', 'SUN', 'BOX', 'RED'],
    medium: ['REACT', 'CODE', 'WEB', 'DATA', 'LOOP'],
    hard: ['JAVASCRIPT', 'COMPONENT', 'INTERFACE', 'DEVELOPER', 'ALGORITHM']
};

export const useHangman = (settings) => {
    const { difficulty, maxMistakes } = settings;

    const [targetWord, setTargetWord] = useState('');
    const [guessedLetters, setGuessedLetters] = useState(new Set());
    const [mistakes, setMistakes] = useState(0);

    const startNewGame = useCallback(() => {
        const wordList = WORDS_DB[difficulty] || WORDS_DB.medium;
        const randomWord = wordList[Math.floor(Math.random() * wordList.length)];

        setTargetWord(randomWord);
        setGuessedLetters(new Set());
        setMistakes(0);
    }, [difficulty]);

    useEffect(() => {
        startNewGame();
    }, [startNewGame]);

    const guessLetter = useCallback((letter) => {
        if (mistakes >= maxMistakes || guessedLetters.has(letter)) return;

        setGuessedLetters((prev) => {
            const newSet = new Set(prev);
            newSet.add(letter);
            return newSet;
        });

        if (!targetWord.includes(letter)) {
            setMistakes((prev) => prev + 1);
        }
    }, [mistakes, maxMistakes, guessedLetters, targetWord]);

    const isLoser = mistakes >= maxMistakes;
    const isWinner = targetWord && targetWord.split('').every((char) => guessedLetters.has(char));

    return {
        targetWord,
        guessedLetters,
        mistakes,
        maxMistakes,
        isWinner,
        isLoser,
        guessLetter,
        startNewGame,
    };
};