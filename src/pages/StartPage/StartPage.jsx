import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button/Button';
import Modal from '../../components/common/Modal/Modal';
import SettingsForm from '../../components/common/SettingsForm/SettingsForm';
import { useSettings } from '../../context/SettingsContext';
import './StartPage.css';

const StartPage = () => {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const { settings } = useSettings();
    const navigate = useNavigate();

    const handleStartGame = () => {
        const userId = settings.userName || 'guest';
        navigate(`/game/${userId}`);
    };

    return (
        <div className="page start-page">
            <h1>Hangman Game</h1>
            <p>Привіт, {settings.userName}!</p>

            <div className="start-buttons">
                <Button onClick={handleStartGame}>Почати гру</Button>
                <Button variant="secondary" onClick={() => setIsSettingsOpen(true)}>
                    Налаштування
                </Button>
            </div>

            <Modal isOpen={isSettingsOpen}>
                <div style={{ padding: '20px' }}>
                    <SettingsForm onClose={() => setIsSettingsOpen(false)} />
                    <div style={{marginTop: '10px', textAlign: 'center'}}>
                        <button
                            onClick={() => setIsSettingsOpen(false)}
                            style={{background: 'none', border: 'none', color: '#aaa', cursor: 'pointer', textDecoration: 'underline'}}
                        >
                            Закрити
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default StartPage;