const { default: makeWASocket, DisconnectReason, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys');
const pino = require('pino');
const qrcode = require('qrcode-terminal');
const { Boom } = require('@hapi/boom');
const { getSessionState } = require('./session');
const logger = require('../utils/logger');
const license = require('../security/license');
const { handleMessages } = require('../handlers/messages');
const { handleGroupParticipants } = require('../handlers/events');

let activeSocket = null;
let reconnecting = false;
const processedMessages = new Set();

async function connectWhatsApp() {
  if (reconnecting) return activeSocket;
  logger.bot('Inicializando conexão WhatsApp...');

  const { state, saveCreds } = await getSessionState();
  const { version } = await fetchLatestBaileysVersion();

  const sock = makeWASocket({
    version,
    auth: state,
    logger: pino({ level: 'silent' }),
    printQRInTerminal: false,
    browser: ['ZYNTRA BOT', 'Chrome', '1.0.0']
  });

  activeSocket = sock;
  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', async (update) => {
    const { connection, lastDisconnect, qr } = update;
    if (qr) {
      logger.bot('Escaneie o QR Code abaixo no WhatsApp:');
      qrcode.generate(qr, { small: true });
    }
    if (connection === 'open') {
      logger.bot('WhatsApp conectado com sucesso.');
      await license.verify();
      license.startPeriodicValidation();
    }
    if (connection === 'close') {
      const code = new Boom(lastDisconnect?.error)?.output?.statusCode;
      const shouldReconnect = code !== DisconnectReason.loggedOut;
      logger.bot(`Conexão encerrada (código: ${code || 'desconhecido'}).`, 'warn');
      if (shouldReconnect) {
        reconnecting = true;
        setTimeout(() => {
          reconnecting = false;
          connectWhatsApp().catch((e) => logger.error('ZYNTRA BOT', e));
        }, 3000);
      }
    }
  });

  sock.ev.on('messages.upsert', async (event) => {
    if (event.type !== 'notify') return;
    for (const msg of event.messages || []) {
      const id = msg.key?.id;
      if (!id || processedMessages.has(id)) continue;
      processedMessages.add(id);
      if (processedMessages.size > 500) {
        const first = processedMessages.values().next().value;
        processedMessages.delete(first);
      }
      await handleMessages(sock, msg);
    }
  });

  sock.ev.on('group-participants.update', async (event) => {
    await handleGroupParticipants(sock, event);
  });

  return sock;
}

module.exports = { connectWhatsApp };