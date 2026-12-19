const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'audiotxt',
  description: 'Transcreve áudio para texto via Zyntra API',
  category: 'tools',
  aliases: ['transcrever'],
  async execute({ query, reply }) {
    if (!query) return reply(theme.error('Uso: /audiotxt <url do áudio>'));
    try {
      const res = await client.post(routes.AUDIOTXT, { url: query });
      return reply(theme.box('TRANSCRIÇÃO', [JSON.stringify(res.data, null, 2).slice(0, 900)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};