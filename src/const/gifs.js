/**
 * Модуль с GIF-анимациями для бота
 * Содержит различные категории анимаций для разных ситуаций
 */

// GIF для празднования
const CELEBRATION_GIFS = [
    'CgACAgQAAxkBAAIBw2cp6gx4r-byjbNcO78cvmK0V6nNAAJaBQAChOo9UBKYw5-iru7fNgQ',
    'CgACAgQAAxkBAAIBwmcp6fgjmzCQIRKUkZob1EuJUnkqAALYAgAC8Q8cU-zG5tTdXcoYNgQ'
];

const AWAITING_GIFS = [
    'CgACAgQAAxkBAAMWaMxhDz39m72610dtS0NAXAXrRF8AAm8FAAIP3dxRs1xcAofDOm02BA',
    'CgACAgIAAxkBAAMXaMxhNvzgW2OmnN5RRTgsDJgiIFEAAgg4AAKq-EhIP1AAAZEZ0en5NgQ',
    'CgACAgQAAxkBAAMYaMxhni2qs5kxWcM0JETwptWDhGcAAvMCAAIXSARTaxVIp6Sg7VE2BA',
    'CgACAgQAAxkBAAMZaMxhx-e5FljENgmfvsKwqmtRpxwAApkEAAKWL-VQg8lWz-46sl82BA',
];

/**
 * Получает случайный GIF из указанной категории
 * @param {string} category - Категория GIF
 * @returns {string|null} ID GIF или null если категория не найдена
 */
function getRandomGif(category) {
    const categories = {
        celebration: CELEBRATION_GIFS,
        awaiting: AWAITING_GIFS,
    };

    const gifArray = categories[category];
    if (!gifArray || gifArray.length === 0) {
        return null;
    }

    return gifArray[Math.floor(Math.random() * gifArray.length)];
}


module.exports = {
    CELEBRATION_GIFS,
    AWAITING_GIFS,

    // Функции для работы с GIF
    getRandomGif,
};
