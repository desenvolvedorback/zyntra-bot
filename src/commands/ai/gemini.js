const client = require('../../api/client');
const theme = require('../../utils/theme');

module.exports = {
  name: 'gemini',
  description: 'Pergunta para a IA Gemini via Zyntra API',
  category: 'ai',
  aliases: ['gm'],
  async execute({ query, reply }) {
    if (!query) return reply(theme.error('Uso: /gemini <pergunta>'));
    try {
      const res = await client.get('/v1/ai/gemini', { prompt: query });
      const answer = res.data?.data?.response || res.data?.response;

      if (!answer) {
        return reply(theme.error('A API não retornou uma resposta de texto.'));
      }

      return reply(theme.box('ZYNTRA AI • GEMINI', [String(answer)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};