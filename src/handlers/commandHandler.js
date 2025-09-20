/**
 * Обработчик команд бота
 * Централизует логику обработки команд
 */

const { GREETINGS } = require('../const');
const { randomArray, getTimeUntil } = require('../utils/helpers');
const { COUNTDOWN_TEXT } = require('../scheduled');
const config = require('../config');
const {getRandomEmoji} = require('../const/emoji');

class CommandHandler {
    constructor(bot) {
        this.bot = bot;
        this.setupCommands();
    }

    setupCommands() {
        // Команда приветствия
        this.bot.onText(/\/zdarova_feanor/, (msg) => this.handleGreeting(msg));

        // Команда обратного отсчета
        this.bot.onText(/\/feanor_kogda_yletai/, (msg) => this.handleCountdown(msg));
    }

    /**
     * Обрабатывает команду приветствия
     * @param {Object} msg - Сообщение
     */
    handleGreeting(msg) {
        try {
            const msgId = msg?.chat?.id;
            const text = randomArray(GREETINGS);
            const emojiXl = getRandomEmoji('like');

            this.bot.sendMessage(msgId, text);
            this.bot.sendMessage(msgId, emojiXl);
        } catch (error) {
            console.warn(error);
        }
    }

    /**
     * Обрабатывает команду приветствия
     * @param {Object} msg - Сообщение
     */
    handleCountdown(msg) {
        try {
            const timeLeft = getTimeUntil(config.schedule.start);
            this.bot.sendMessage(msg?.chat?.id, COUNTDOWN_TEXT(timeLeft));
        } catch (error) {
            console.warn(error);
        }
    }
}

module.exports = { CommandHandler };
