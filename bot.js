/**
 * Главный файл Telegram бота для УЛЕТАЯ
 *
 */

const TelegramBot = require('node-telegram-bot-api');
const OpenAI = require('openai');

// Импорт модулей
const config = require('./src/config');
const { CommandHandler } = require('./src/handlers/commandHandler');
const { MessageHandler } = require('./src/handlers/messageHandler');
const { ScheduleHandler } = require('./src/handlers/scheduleHandler');

// Инициализация
const bot = new TelegramBot(config.bot.token, { polling: config.bot.polling });
const openai = new OpenAI({
    baseURL: config.ai.baseURL,
    apiKey: config.ai.apiKey
});

// Инициализация обработчиков
const commandHandler = new CommandHandler(bot);
const messageHandler = new MessageHandler(bot, openai);
const scheduleHandler = new ScheduleHandler(bot);

// Graceful shutdown
process.on('SIGINT', () => {
    bot.stopPolling();
    process.exit(0);
});

process.on('SIGTERM', () => {
    bot.stopPolling();
    process.exit(0);
});
