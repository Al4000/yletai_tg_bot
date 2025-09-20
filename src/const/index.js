/**
 * Центральный модуль для экспорта всех констант
 * Обеспечивает удобный импорт констант из одного места
 */

const { LIKE_EMOJI, DISLIKE_EMOJI, ANGRY_EMOJI, BAN_EMOJI, FOOTBALL_EMOJI, SURPRISE_EMOJI } = require('./emoji');
const { GREETINGS } = require('./greetings');

module.exports = {
    // Эмодзи для реакций
    emoji: {
        like: LIKE_EMOJI,
        dislike: DISLIKE_EMOJI,
        angry: ANGRY_EMOJI,
        ban: BAN_EMOJI,
        football: FOOTBALL_EMOJI,
        surprise: SURPRISE_EMOJI,
    },

    // Приветствия
    GREETINGS,
};
