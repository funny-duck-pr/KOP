import React from 'react';
import Button from '../../components/common/Button/Button';
import './StartPage.css';

const StartPage = ({ onStart }) =>
{
    return (
        <div className="page start-page">
            <h1>Hangman Game</h1>
            <p>Вгадайте слово, щоб врятувати персонажа!</p>
            <Button onClick={onStart}>Почати гру</Button>
        </div>
    );
};

export default StartPage;