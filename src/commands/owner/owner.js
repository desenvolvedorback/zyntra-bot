const env = require('../../config/env');
const theme = require('../../utils/theme');

module.exports = {
  name: 'owner',
  description: 'Mostra informações do proprietário do bot',
  category: 'general',
  aliases: ['dono'],
  async execute({ reply }) {
    const owner = env.ownerNumbers[0] || 'Não configurado';
    return reply(theme.box('PROPRIETÁRIO', [`Número: ${owner}`, `Bot: ${env.botName}`]));
  }
};