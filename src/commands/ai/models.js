const client = require('../../api/client');
const theme = require('../../utils/theme');

const AI_ROUTES = {
  chat: { path: '/v1/ai/chat', title: 'CHAT' },
  copilot: { path: '/v1/ai/copilot', title: 'COPILOT' },
  geminipro: { path: '/v1/ai/geminipro', title: 'GEMINI PRO' },
  meta: { path: '/v1/ai/meta', title: 'META AI' },
  mistral: { path: '/v1/ai/mistral', title: 'MISTRAL' },
  perplexity: { path: '/v1/ai/perplexity', title: 'PERPLEXITY' },
  code: { path: '/v1/ai/code', title: 'CODE' },
  codeexplain: { path: '/v1/ai/code/explain', title: 'EXPLICAR CÓDIGO' },
  correct: { path: '/v1/ai/correct', title: 'CORRIGIR TEXTO' },
  debug: { path: '/v1/ai/debug', title: 'DEBUG' },
  explain: { path: '/v1/ai/explain', title: 'EXPLICAR' },
  summarize: { path: '/v1/ai/summarize', title: 'RESUMO' },
  translate: { path: '/v1/ai/translate', title: 'TRADUÇÃO' },
  website: { path: '/v1/ai/website', title: 'WEBSITE' }
};

module.exports = {
  name: 'ai',
  description: 'Modelos e ferramentas de texto/código da Zyntra AI',
  category: 'ai',
  aliases: Object.keys(AI_ROUTES),
  async execute({ msg, args, reply }) {
    const rawText = (
      msg.message?.conversation ||
      msg.message?.extendedTextMessage?.text ||
      ''
    ).trim();

    const firstWord = rawText.split(/\s+/)[0].replace(/^[^a-zA-Z0-9]+/, '').toLowerCase();
    const type = AI_ROUTES[firstWord] ? firstWord : (args.shift() || '').toLowerCase();
    const prompt = args.join(' ').trim();

    if (!type || !AI_ROUTES[type]) {
      return reply(theme.box('ZYNTRA AI • MODELOS & TEXTO', [
        'Uso: `/<comando> <prompt>`',
        '',
        Object.keys(AI_ROUTES).map((k) => `• ${k}`).join('\n┃ ')
      ]));
    }

    if (!prompt) {
      return reply(theme.error(`Uso: /${type} <texto ou pergunta>`));
    }

    try {
      const res = await client.get(AI_ROUTES[type].path, { prompt });
      const answer =
        res.data?.data?.response ||
        res.data?.response ||
        res.data?.data?.result ||
        res.data?.result;

      if (!answer) {
        return reply(theme.error('A API não retornou uma resposta de texto.'));
      }

      return reply(theme.box(`ZYNTRA AI • ${AI_ROUTES[type].title}`, [String(answer)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};