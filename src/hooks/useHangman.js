import { useState, useCallback, useEffect } from 'react';

const WORDS = ['REACT', 'JAVASCRIPT', 'FRONTEND', 'COMPONENT', 'HOOK'];

export const useHangman = () =>
{
    const [targetWord, setTargetWord] = useState('');
    const [guessedLetters, setGuessedLetters] = useState(new Set());
    const [mistakes, setMistakes] = useState(0);
    const maxMistakes = 6;

    // Функція для запуску/перезапуску гри
    const startNewGame = useCallback(() =>
    {
        const randomWord = WORDS[Math.floor(Math.random() * WORDS.length)];
        setTargetWord(randomWord);
        setGuessedLetters(new Set());
        setMistakes(0);
    }, []);

    // Ініціалізація гри при першому рендері
    useEffect(() =>
    {
        startNewGame();
    }, [startNewGame]);

    // Основна логіка: вгадування літери
    const guessLetter = useCallback((letter) =>
    {
        if (mistakes >= maxMistakes || guessedLetters.has(letter)) return;

        setGuessedLetters((prev) =>
        {
            const newSet = new Set(prev);
            newSet.add(letter);
            return newSet;
        });

        if (!targetWord.includes(letter))
        {
            setMistakes((prev) => prev + 1);
        }
    }, [mistakes, maxMistakes, guessedLetters, targetWord]);

    const isLoser = mistakes >= maxMistakes;
    const isWinner = targetWord
        .split('')
        .every((char) => guessedLetters.has(char)) && targetWord.length > 0;

    return{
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