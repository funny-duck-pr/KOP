import React from 'react';
import Button from '../../components/common/Button/Button';
import './ResultPage.css';

const ResultPage = ({ isWinner, word, onRestart, onGoHome }) =>
{
    return (
        <div className="page result-page">
            <h2>{isWinner ? "Перемога!" : "Поразка :("}</h2>

            <p>Загадане слово було: <strong>{word}</strong></p>

            <div className="result-buttons">
                <Button onClick={onRestart}>Спробувати ще</Button>
                <Button onClick={onGoHome} variant="secondary">Головне меню</Button>
            </div>
        </div>
    );
};

export default ResultPage;