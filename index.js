const { loadCommands } = require('./src/handlers/commands');
const { connectWhatsApp } = require('./src/connection/whatsapp');
const license = require('./src/security/license');
const logger = require('./src/utils/logger');

async function bootstrap() {
  loadCommands();
  await connectWhatsApp();
}

process.on('SIGINT', () => {
  license.stopPeriodicValidation();
  logger.bot('Encerrando processo de forma segura...');
  process.exit(0);
});

process.on('unhandledRejection', (err) => logger.error('ZYNTRA BOT', err));
process.on('uncaughtException', (err) => logger.error('ZYNTRA BOT', err));

bootstrap();