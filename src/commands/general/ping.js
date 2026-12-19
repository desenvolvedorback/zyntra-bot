// src/commands/general/ping.js
const theme = require('../../utils/theme');
module.exports = {
  name: 'ping',
  description: 'Mede a latência de resposta do bot',
  category: 'general',
  aliases: ['latencia'],
  async execute({ reply }) {
    const start = Date.now();
    await reply(theme.ok(`Pong! Latência: *${Date.now() - start}ms*`));
  }
};