const client = require('../../api/client');
const theme = require('../../utils/theme');

module.exports = {
  name: 'claude',
  description: 'Pergunta para a IA Claude via Zyntra API',
  category: 'ai',
  aliases: ['cl'],
  async execute({ query, reply }) {
    if (!query) return reply(theme.error('Uso: /claude <pergunta>'));
    try {
      const res = await client.get('/v1/ai/claude', { prompt: query });
      const answer = res.data?.data?.response || res.data?.response;

      if (!answer) {
        return reply(theme.error('A API não retornou uma resposta de texto.'));
      }

      return reply(theme.box('ZYNTRA AI • CLAUDE', [String(answer)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};