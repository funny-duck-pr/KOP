import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useSettings } from '../../../context/SettingsContext';
import Button from '../Button/Button';
import './SettingsForm.css';

const schema = yup.object().shape({
    userName: yup.string().required("Ім'я обов'язкове").min(2, "Мінімум 2 символи"),
    difficulty: yup.string().required(),
    maxMistakes: yup
        .number()
        .typeError('Має бути числом')
        .required()
        .min(3, 'Мінімум 3 спроби')
        .max(10, 'Максимум 10 спроб'),
});

const SettingsForm = ({ onClose }) => {
    const { settings, updateSettings } = useSettings();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
        defaultValues: settings,
    });

    const onSubmit = (data) => {
        updateSettings(data);
        if (onClose) onClose();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="settings-form">
            <h3>Налаштування гри</h3>

            <div className="form-group">
                <label>Ім'я гравця</label>
                <input {...register('userName')} />
                <p className="error">{errors.userName?.message}</p>
            </div>

            <div className="form-group">
                <label>Складність</label>
                <select {...register('difficulty')}>
                    <option value="easy">Легко (короткі слова)</option>
                    <option value="medium">Середньо (стандарт)</option>
                    <option value="hard">Важко (довгі слова)</option>
                </select>
            </div>

            <div className="form-group">
                <label>Кількість спроб (3-10)</label>
                <input type="number" {...register('maxMistakes')} />
                <p className="error">{errors.maxMistakes?.message}</p>
            </div>

            <Button type="submit">Зберегти</Button>
        </form>
    );
};

export default SettingsForm;