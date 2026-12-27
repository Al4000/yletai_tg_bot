/**
 * Обработчик сообщений бота
 * Централизует логику обработки пользовательских сообщений
 */

const { chatHelper, setReaction} = require('../utils/helpers');
const config = require('../config');
const { emoji } = require('../const');
const {getRandomEmoji} = require('../const/emoji');

class MessageHandler {
    constructor(bot, openai) {
        this.bot = bot;
        this.openai = openai;
        this.setupMessageHandlers();
    }

    setupMessageHandlers() {
        // Обработка слова "Купил"
        this.bot.onText(config.patterns.buy, (msg) => this.handleBuy(msg));

        // Пересылка личных сообщений админа в рабочий чат
        this.bot.on('message', (msg) => this.handlePrivateChatMessage(msg));

        // Обработка всех сообщений (для AI)
        this.bot.on('message', (msg) => this.handleGeneralMessage(msg));
    }

    /**
     * Копирует личные сообщения админа в рабочий чат от имени бота.
     * copyMessage сохраняет тип сообщения и не показывает исходного автора.
     *
     * @param {Object} msg - Сообщение Telegram
     */
    async handlePrivateChatMessage(msg) {
        const chatId = msg?.chat?.id;
        const userId = msg?.from?.id;
        const messageId = msg?.message_id;

        if (
            msg?.chat?.type !== 'private' ||
            userId !== config.bot.adminId ||
            !messageId
        ) {
            return;
        }

        try {
            await this.bot.copyMessage(config.bot.chatId, chatId, messageId);
            logger.info('Личное сообщение отправлено в рабочий чат', {
                adminId: userId,
                privateChatId: chatId,
                workChatId: config.bot.chatId,
                messageId
            });
        } catch (error) {
            errorHandler.handleTelegramError(error, {
                action: 'copy_private_chat_message'
            });
        }
    }

    /**
     * Обрабатывает общие сообщения (для AI)
     * @param {Object} msg - Сообщение
     */
    async handleGeneralMessage(msg) {
        try {
            const text = msg?.text;
            const chatId = msg?.chat?.id;

            if (text?.toLowerCase().indexOf(config.bot.name.toLowerCase()) > -1) {
                const formattedText = text.replace(config.bot.name, '');
                await this.handleAIRequest(chatId, formattedText);
            }
        } catch (error) {
            console.warn(error);
        }
    }

    /**
     * Обрабатывает сообщение о покупке
     * @param {Object} msg - Сообщение
     */
    handleBuy(msg) {
        try {
            const chatId = msg?.chat?.id;
            const msgId = msg?.message_id;
            const emojiXl = getRandomEmoji('celebration');
            const reaction = setReaction(emoji.like);

            this.bot.setMessageReaction(chatId, msgId, { reaction });
            this.bot.sendMessage(chatId, emojiXl);
        } catch (error) {
            console.warn(error);
        }
    }

    /**
     * Обрабатывает запрос к AI
     * @param {string} chatId - ID чата
     * @param {string} text - Текст сообщения
     */
    async handleAIRequest(chatId, text) {
        try {
            const userInput = text;
            const message = { role: 'user', content: userInput };
            const result = await chatHelper(this.openai, message);

            if (result.content && typeof result.content === 'string') {
                const telegramifyMarkdown = require('telegramify-markdown');
                const formattedResult = telegramifyMarkdown(result.content);

                this.bot.sendMessage(chatId, formattedResult, { parse_mode: 'MarkdownV2' });
            }

        } catch (error) {
            throw error; // Пробрасываем ошибку для обработки в handleGeneralMessage
        }
    }
}

module.exports = { MessageHandler };
