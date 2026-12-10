
const winston = require('winston');
const fs = require('fs');
const path = require('path');

// Create logs directory
const logDirectory = path.join(__dirname, '../logs');

if (!fs.existsSync(logDirectory)) {
    fs.mkdirSync(logDirectory, { recursive: true });
}

// Logger configuration
const logger = winston.createLogger({

    level: 'info',

    format: winston.format.combine(

        winston.format.timestamp({
            format: 'YYYY-MM-DD HH:mm:ss'
        }),

        winston.format.printf(({ timestamp, level, message }) => {
            return `${timestamp} [${level.toUpperCase()}]: ${message}`;
        })

    ),

    transports: [

        // Console logging
        new winston.transports.Console(),

        // File logging
        new winston.transports.File({
            filename: path.join(logDirectory, 'automation.log')
        })

    ]

});

module.exports = { logger };






