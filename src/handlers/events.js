const env = require('../config/env');
const { getGroup } = require('../database/db');
const theme = require('../utils/theme');

async function handleGroupParticipants(sock, event) {
  const cfg = env.loadConfig();
  const groupCfg = getGroup(event.id);

  for (const participant of event.participants || []) {
    const num = participant.split('@')[0];
    if (event.action === 'add' && cfg.welcomeEnabled && groupCfg.welcome) {
      await sock.sendMessage(event.id, {
        text: theme.box('BEM-VINDO(A)', [`Olá @${num}, seja bem-vindo(a) ao grupo!`]),
        mentions: [participant]
      });
    }
    if (event.action === 'remove' && cfg.goodbyeEnabled && groupCfg.goodbye) {
      await sock.sendMessage(event.id, {
        text: theme.box('DESPEDIDA', [`@${num} saiu do grupo.`]),
        mentions: [participant]
      });
    }
  }
}

module.exports = { handleGroupParticipants };