const client = require('../../api/client');
const theme = require('../../utils/theme');

module.exports = {
  name: 'grok',
  description: 'Pergunta para a IA Grok via Zyntra API',
  category: 'ai',
  aliases: [],
  async execute({ query, reply }) {
    if (!query) return reply(theme.error('Uso: /grok <pergunta>'));
    try {
      const res = await client.get('/v1/ai/grok', { prompt: query });
      const answer = res.data?.data?.response || res.data?.response;

      if (!answer) {
        return reply(theme.error('A API não retornou uma resposta de texto.'));
      }

      return reply(theme.box('ZYNTRA AI • GROK', [String(answer)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};