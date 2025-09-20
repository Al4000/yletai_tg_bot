/**
 * Централизованная конфигурация приложения
 * Содержит все настройки и константы
 */

require('dotenv').config();

// Валидация обязательных переменных окружения
const requiredEnvVars = ['TOKEN', 'CHAT_ID', 'ADMIN_ID', 'OPEN_ROUTER_TOKEN2'];
const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingVars.length > 0) {
    throw new Error(`Отсутствуют обязательные переменные окружения: ${missingVars.join(', ')}`);
}

// Основные настройки
const config = {
    // Telegram Bot
    bot: {
        token: process.env.TOKEN,
        chatId: process.env.CHAT_ID,
        adminId: parseInt(process.env.ADMIN_ID, 10),
        polling: true,
        name: 'Феанор',
    },

    // OpenAI/OpenRouter
    ai: {
        baseURL: 'https://openrouter.ai/api/v1',
        apiKey: process.env.OPEN_ROUTER_TOKEN2,
        model: 'deepseek/deepseek-chat',
    },

    // Расписание
    schedule: {
        start: new Date('08 July 2026 12:00 UTC+3'),
        // Первый день месяца
        notification: '0 0 10 1 * *',
    },

    // Регулярные выражения
    patterns: {
        buy: /[Кк][Уу][Пп][Ии][а-яё]*/gi,
    },
};

module.exports = config;
