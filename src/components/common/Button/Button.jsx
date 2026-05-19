import React from 'react';
import './Button.css';

/**
 * Базовий компонент кнопки.
 * @param {Object} props - Властивості компонента.
 * @param {React.ReactNode} props.children - Вміст кнопки (текст або інші елементи).
 * @param {Function} props.onClick - Обробник події кліку.
 * @param {'primary' | 'secondary'} [props.variant='primary'] - Візуальний стиль кнопки.
 * @returns {JSX.Element}
 */

const Button = ({ children, onClick, variant = 'primary' }) =>
{
    return (
        <button className={`btn btn-${variant}`} onClick={onClick}>
            {children}
        </button>
    );
};

export default Button;