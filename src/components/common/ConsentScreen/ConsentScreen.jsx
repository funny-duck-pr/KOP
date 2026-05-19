import React from 'react';
import Button from '../Button/Button';
import './ConsentScreen.css';

const ConsentScreen = ({ onAccept }) => {
    return (
        <div className="consent-overlay">
            <div className="consent-box">
                <h2>Welcome to Hangman! 🎮</h2>
                <p>
                    Before you start playing, we need your permission.
                    We use your browser's <strong>Local Storage</strong> to save your player name and game settings.
                </p>
                <p>
                    By clicking "I Accept", you agree to our <a href="/PRIVACY.md" target="_blank" rel="noreferrer">Privacy Policy</a>.
                    No data is sent to external servers.
                </p>
                <div className="consent-buttons">
                    <Button onClick={onAccept}>I Accept & Play</Button>
                </div>
            </div>
        </div>
    );
};

export default ConsentScreen;