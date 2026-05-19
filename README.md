# Hangman Game (React + Context)

## Основні можливості

* **Динамічна складність**
  Рівень складності можна змінювати.

* **Адаптивний дизайн**
  Коректно працює на мобільних пристроях і десктопах.

* **GDPR Compliance**
  Блокуючий Cookie Popup. Доступ до гри надається лише після прийняття умов.

## Технологічний стек

### Frontend

* React (Vite)
* CSS

### State Management

* React Context
* Custom Hooks

### Routing

* React Router DOM

### Інше

* React Portal — модальне вікно результатів
* Local Storage — збереження налаштувань

## Встановлення та запуск

### 1. Встановити залежності

* npm install

### 2. Запустити режим розробки

* npm run dev

### 3. Зібрати production-версію

* npm run build

## Документація

### 1. JSDoc (технічна документація)

Проєкт задокументовано за допомогою JSDoc:

* компоненти
* хуки
* контекст

Згенерувати документацію: npm run docs

Переглянути документацію можна [тут](https://drive.google.com/file/d/1dW9svD6Tjw7JU6yxS-GIs1BMRozPJLn9/view?usp=sharing)

### 2. Storybook (візуальна документація)

Описані компоненти:

* Button — базовий компонент
* HangmanFigure — комплексний компонент. Кожен має кілька варіацій станів.

Запуск Storybook: npm run storybook

[Storybook](https://drive.google.com/file/d/1dCNXiaIU9y7Gb2RzyuN-ziOD_SiajQUm/view?usp=sharing)

### 3. Ліцензія

[LICENSE](./LICENSE)

## GDPR та конфіденційність

Додаток використовує Local Storage для збереження:

* рівня складності
* стану згоди у Cookie Popup

Доступ до гри надається лише після прийняття умов у Cookie Popup.

[Політика конфіденційності](./PRIVACY.md)

## Автор

[Юрчук Артем](https://github.com/funny-duck-pr)