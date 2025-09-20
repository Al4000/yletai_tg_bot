/**
 * Обработчик расписания
 * Централизует логику работы с расписанием
 */

const schedule = require('node-schedule');
const config = require('../config');
const { COUNTDOWN_TEXT } = require('../scheduled');
const {getRandomGif} = require('../const/gifs');
const {getTimeUntil} = require('../utils/helpers');

class ScheduleHandler {
    constructor(bot) {
        this.bot = bot;
        this.jobs = new Map();
        this.setupSchedule();
    }

    setupSchedule() {
        // Планировщик уведомлений
        this.scheduleNotificationMessage();
    }

    /**
     * Настраивает расписание уведомлений
     */
    scheduleNotificationMessage() {
        const job = schedule.scheduleJob(config.schedule.notification, () => {
            this.handleNotificationMessage();
        });

        this.jobs.set('notification', job);
    }

    /**
     * Обрабатывает уведомление
     */
    handleNotificationMessage() {
        try {
            const gif = getRandomGif('awaiting');
            const timeLeft = getTimeUntil(config.schedule.start);

            this.bot.sendDocument(config.bot.chatId, gif, {
                caption: COUNTDOWN_TEXT(timeLeft),
            });
        } catch (error) {
            console.warn(error);
        }
    }
}

module.exports = { ScheduleHandler };
