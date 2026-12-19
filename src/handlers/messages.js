const env = require('../config/env');
const license = require('../security/license');
const { resolveCommand } = require('./commands');
const theme = require('../utils/theme');
const logger = require('../utils/logger');

const spamTracker = new Map();

function extractText(msg) {
  const m = msg.message || {};
  return (
    m.conversation ||
    m.extendedTextMessage?.text ||
    m.imageMessage?.caption ||
    m.videoMessage?.caption ||
    ''
  ).trim();
}

function isSpam(sender, cfg) {
  if (!cfg.antiSpam) return false;
  const now = Date.now();
  const entry = spamTracker.get(sender) || [];
  const recent = entry.filter((t) => now - t < (cfg.spamWindowMs || 7000));
  recent.push(now);
  spamTracker.set(sender, recent);
  return recent.length > (cfg.spamLimit || 5);
}

async function handleMessages(sock, msg) {
  try {
    if (!msg.message || msg.key.fromMe) return;

    const from = msg.key.remoteJid;
    const rawSender =
      msg.key.participantAlt ||
      msg.key.remoteJidAlt ||
      msg.key.participant ||
      from;
    const sender = rawSender;
    const senderNumber = rawSender.split('@')[0].split(':')[0].replace(/\D/g, '');
    const senderLid = (msg.key.participant || from).split('@')[0].split(':')[0].replace(/\D/g, '');
    const isGroup = from.endsWith('@g.us');
    const isOwner =
      env.ownerNumbers.includes(senderNumber) ||
      env.ownerNumbers.includes(senderLid);

    const text = extractText(msg);
    if (!text) return;

    const cfg = env.loadConfig();
    const prefix = env.prefix;
    let cmdName = '';
    let args = [];

    if (cfg.prefixEnabled && prefix) {
      if (!text.startsWith(prefix)) return;
      const parts = text.slice(prefix.length).trim().split(/\s+/);
      cmdName = (parts.shift() || '').toLowerCase();
      args = parts;
    } else {
      const parts = text.trim().split(/\s+/);
      cmdName = (parts.shift() || '').toLowerCase();
      args = parts;
    }

    const command = resolveCommand(cmdName);
    if (!command) return;

    if (!isOwner && isSpam(sender, cfg)) {
      await sock.sendMessage(
        from,
        { text: theme.error('Muitas requisições seguidas. Aguarde alguns segundos.') },
        { quoted: msg }
      );
      return;
    }

    if (command.name !== 'config' && !license.isAuthorized) {
      await sock.sendMessage(
        from,
        {
          text: theme.error(
            'Bot bloqueado: ZYNTRA_API_KEY ausente, inválida ou inativa.\nConsulte: https://zyntra-api-eosin.vercel.app/#planos'
          )
        },
        { quoted: msg }
      );
      return;
    }

    if (command.ownerOnly && !isOwner) {
      await sock.sendMessage(
        from,
        {
          text: theme.error(`Comando restrito ao proprietário.\nSeu ID detectado: ${senderNumber}\nSeu LID detectado: ${senderLid}`)
        },
        { quoted: msg }
      );
      return;
    }

    if (command.groupOnly && !isGroup) {
      await sock.sendMessage(
        from,
        { text: theme.error('Comando disponível apenas em grupos.') },
        { quoted: msg }
      );
      return;
    }

    await command.execute({
      sock,
      msg,
      from,
      sender,
      senderNumber,
      isGroup,
      isOwner,
      args,
      query: args.join(' ').trim(),
      prefix,
      reply: (textOut) => sock.sendMessage(from, { text: textOut }, { quoted: msg })
    });
  } catch (err) {
    logger.error('ZYNTRA BOT', err);
  }
}

module.exports = { handleMessages };