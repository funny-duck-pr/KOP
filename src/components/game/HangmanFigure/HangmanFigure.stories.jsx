import HangmanFigure from './HangmanFigure';

export default {
    title: 'Game/HangmanFigure',
    component: HangmanFigure,
};

export const NoMistakes = {
    args: {
        mistakes: 0,
    },
};

export const HalfMistakes = {
    args: {
        mistakes: 3,
    },
};

export const GameOver = {
    args: {
        mistakes: 6,
    },
};