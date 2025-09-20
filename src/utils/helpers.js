// Конфигурация по умолчанию для AI
const DEFAULT_AI_CONFIG = {
    model: 'deepseek/deepseek-chat',
    systemMessage: 'You are a helpful assistant.'
};

/**
 * Возвращает случайный элемент из массива
 * @param {Array} arr - Исходный массив
 * @returns {*} Случайный элемент массива
 */
function randomArray(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
        return null;
    }

    return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Перемешивает массив (алгоритм Фишера-Йетса)
 * @param {Array} array - Массив для перемешивания
 * @returns {Array} Новый перемешанный массив
 */
function shuffleArray(array) {
    if (!Array.isArray(array)) {
        return [];
    }

    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

/**
 * Создает объект реакции для Telegram
 * @param {Array} emojis - Массив эмодзи для выбора
 * @returns {Array} Массив с объектом реакции
 */
function setReaction(emojis) {
    if (!Array.isArray(emojis) || emojis.length === 0) {
        return [];
    }

    const emoji = randomArray(emojis);
    return emoji ? [{ type: 'emoji', emoji }] : [];
}

/**
 * Помощник для работы с AI чатом
 * @param {Object} openai - Экземпляр OpenAI клиента
 * @param {Object} message - Сообщение для отправки
 * @param {string} model - Модель для использования
 * @param {string} systemConfiguration - Системная конфигурация
 * @param {Array} messageHistory - История сообщений
 * @returns {Promise<Object>} Ответ от AI
 */
async function chatHelper(
    openai,
    message,
    model = DEFAULT_AI_CONFIG.model,
    systemConfiguration = DEFAULT_AI_CONFIG.systemMessage,
    messageHistory = []
) {
    try {
        // Валидация входных параметров
        if (!openai || typeof openai.chat?.completions?.create !== 'function') {
            throw new Error('Неверный экземпляр OpenAI клиента');
        }

        if (!message || typeof message !== 'object' || !message.content) {
            throw new Error('Неверное сообщение для AI');
        }

        // Ограничиваем размер истории сообщений
        const maxHistoryLength = 10;
        const limitedHistory = messageHistory.slice(-maxHistoryLength);

        const completion = await openai.chat.completions.create({
            model,
            messages: [
                { role: 'system', content: systemConfiguration },
                ...limitedHistory,
                message,
            ],
            max_tokens: 1000,
            temperature: 0.7,
            timeout: 30000 // 30 секунд таймаут
        });

        const response = completion?.choices[0]?.message;
        if (!response || !response.content) {
            throw new Error('Пустой ответ от AI');
        }

        return {
            role: 'assistant',
            content: response.content.trim()
        };
    } catch (error) {
        console.error('Ошибка в chatHelper:', error);
        return {
            role: 'assistant',
            content: 'Произошла ошибка при обращении к AI'
        };
    }
}

function getTimeUntil(targetDate) {
    let now = new Date();
    let years = targetDate.getFullYear() - now.getFullYear();
    let months = targetDate.getMonth() - now.getMonth();
    let days = targetDate.getDate() - now.getDate();
    let hours = targetDate.getHours() - now.getHours();

    if (hours < 0) {
        hours += 24;
        days--;
    }

    if (days < 0) {
        // Предыдущий месяц
        months--;
        // Получить последний день предыдущего месяца
        let lastDayOfMonth = new Date(now.getFullYear(), now.getMonth() + months, 0).getDate();
        days += lastDayOfMonth;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    months = years * 12 + months;

    return { months, days, hours };
}

module.exports = {
    randomArray,
    shuffleArray,
    setReaction,
    chatHelper,
    getTimeUntil,
};
