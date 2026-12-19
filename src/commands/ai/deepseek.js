const client = require('../../api/client');
const theme = require('../../utils/theme');

module.exports = {
  name: 'deepseek',
  description: 'Pergunta para a IA DeepSeek via Zyntra API',
  category: 'ai',
  aliases: ['ds'],
  async execute({ query, reply }) {
    if (!query) return reply(theme.error('Uso: /deepseek <pergunta>'));
    try {
      const res = await client.get('/v1/ai/deepseek', { prompt: query });
      const answer = res.data?.data?.response || res.data?.response;

      if (!answer) {
        return reply(theme.error('A API não retornou uma resposta de texto.'));
      }

      return reply(theme.box('ZYNTRA AI • DEEPSEEK', [String(answer)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};