import React from 'react';
import './HangmanFigure.css';

/**
 * Візуальне відображення шибениці залежно від кількості помилок.
 * @param {Object} props - Властивості компонента.
 * @param {number} props.mistakes - Поточна кількість помилок гравця (від 0 до 6).
 * @returns {JSX.Element}
 */

const HangmanFigure = ({ mistakes }) =>
{
    const strokeWidth = 4;
    const structureColor = "#a1a1aa";
    const manColor = "#ff4d4d";

    const bodyParts = [
        <circle key="head" cx="140" cy="70" r="20" stroke={manColor} strokeWidth={strokeWidth} fill="none" />,
        <line key="body" x1="140" y1="90" x2="140" y2="150" stroke={manColor} strokeWidth={strokeWidth} />,
        <line key="l-arm" x1="140" y1="100" x2="110" y2="130" stroke={manColor} strokeWidth={strokeWidth} />,
        <line key="r-arm" x1="140" y1="100" x2="170" y2="130" stroke={manColor} strokeWidth={strokeWidth} />,
        <line key="l-leg" x1="140" y1="150" x2="110" y2="190" stroke={manColor} strokeWidth={strokeWidth} />,
        <line key="r-leg" x1="140" y1="150" x2="170" y2="190" stroke={manColor} strokeWidth={strokeWidth} />,
    ];

    return (
        <div className="hangman-container">
            <h3>Спроби: {mistakes} / 6</h3>
            <svg width="200" height="250" viewBox="0 0 200 250" className="hangman-svg">
                <line x1="20" y1="230" x2="100" y2="230" stroke={structureColor} strokeWidth={strokeWidth} strokeLinecap="round" /> {/* Основа */}
                <line x1="60" y1="230" x2="60" y2="20" stroke={structureColor} strokeWidth={strokeWidth} strokeLinecap="round" />  {/* Стовп */}
                <line x1="60" y1="20" x2="140" y2="20" stroke={structureColor} strokeWidth={strokeWidth} strokeLinecap="round" />   {/* Перекладина */}
                <line x1="140" y1="20" x2="140" y2="50" stroke={structureColor} strokeWidth={strokeWidth} strokeLinecap="round" />  {/* Мотузка */}
                {bodyParts.slice(0, mistakes)}
            </svg>
        </div>
    );
};

export default HangmanFigure;