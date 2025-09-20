const { getTimeUntil } = require('./utils/helpers');
const config = require('./config');
/**
 * Модуль с текстовыми сообщениями для планировщика
 * Содержит шаблоны сообщений для автоматической отправки
 */

// Обратный отсчет
const COUNTDOWN_TEXT = (timeLeft) => `
📅ДО YЛЕТАЙ:

🕦${timeLeft.months} месяцев, ${timeLeft.days} дней, ${timeLeft.hours} часов
`;

module.exports = {
    COUNTDOWN_TEXT,
};
