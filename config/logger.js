const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  defaultMeta: { service: 'url-shortener-service' },
  transports: [
    new winston.transports.Console(),
  ],
});


module.exports = logger;