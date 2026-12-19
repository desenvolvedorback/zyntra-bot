const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'gpt',
  description: 'Pergunta para a IA GPT via Zyntra API',
  category: 'ai',
  aliases: ['ia'],
  async execute({ query, reply }) {
    if (!query) return reply(theme.error('Uso: /gpt <pergunta>'));
    try {
      const res = await client.get(routes.AI_GPT, { prompt: query });
      const answer = res.data?.data?.response || res.data?.response;

      if (!answer) {
        return reply(theme.error('A API não retornou uma resposta de texto.'));
      }

      return reply(theme.box('ZYNTRA AI • GPT', [String(answer)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};