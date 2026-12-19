const client = require('../../api/client');
const theme = require('../../utils/theme');
const { resolveMediaBuffer } = require('../../utils/media');

const IMAGE_ROUTES = {
  anime: { path: '/v1/ai/image/anime', param: 'prompt', title: 'ANIME' },
  animeia: { path: '/v1/ai/image/animeia', param: 'prompt', title: 'ANIME IA' },
  cartoon: { path: '/v1/ai/image/cartoon', param: 'prompt', title: 'CARTOON' },
  ailogo: { path: '/v1/ai/image/logo', param: 'text', title: 'LOGO IA' },
  logosnow: { path: '/v1/ai/image/logosnow', param: 'prompt', title: 'LOGO SNOW' }
};

module.exports = {
  name: 'imgia',
  description: 'Geradores de imagem e logo com IA da Zyntra API',
  category: 'ai',
  aliases: [...Object.keys(IMAGE_ROUTES), 'aiprocessors'],
  async execute({ sock, msg, from, args, reply }) {
    const rawText = (
      msg.message?.conversation ||
      msg.message?.extendedTextMessage?.text ||
      ''
    ).trim();

    const firstWord = rawText.split(/\s+/)[0].replace(/^[^a-zA-Z0-9]+/, '').toLowerCase();

    if (firstWord === 'aiprocessors' || (firstWord === 'imgia' && args[0] === 'processors')) {
      try {
        const res = await client.get('/v1/ai/image/processors');
        return reply(theme.box('AI IMAGE • PROCESSORS', [
          JSON.stringify(res.data?.data || res.data, null, 2).slice(0, 1400)
        ]));
      } catch (err) {
        return reply(theme.error(err.message));
      }
    }

    const type = IMAGE_ROUTES[firstWord] ? firstWord : (args.shift() || '').toLowerCase();
    const prompt = args.join(' ').trim();

    if (!type || !IMAGE_ROUTES[type]) {
      return reply(theme.box('ZYNTRA AI • IMAGENS', [
        'Uso: `/<comando> <descrição>`',
        '',
        Object.keys(IMAGE_ROUTES).map((k) => `• ${k}`).join('\n┃ '),
        '• aiprocessors'
      ]));
    }

    if (!prompt) {
      return reply(theme.error(`Uso: /${type} <descrição>`));
    }

    try {
      const route = IMAGE_ROUTES[type];
      const res = await client.get(
        route.path,
        { [route.param]: prompt },
        { responseType: 'arraybuffer' }
      );
      const media = await resolveMediaBuffer(res.data, res.headers);
      await sock.sendMessage(
        from,
        { image: media.buffer, caption: theme.ok(`*${route.title}* gerado para: _${prompt}_`) },
        { quoted: msg }
      );
    } catch (err) {
      return reply(theme.error(`Erro ao gerar ${type}: ${err.message}`));
    }
  }
};