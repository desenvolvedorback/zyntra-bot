const client = require('../../api/client');
const theme = require('../../utils/theme');
const { resolveMediaBuffer } = require('../../utils/media');

module.exports = {
  name: 'ttp2',
  description: 'Cria figurinha estática de texto via Zyntra API',
  category: 'media',
  aliases: ['figtexto', 'stexto'],
  async execute({ sock, msg, from, query, reply }) {
    if (!query) return reply(theme.error('Uso: /ttp2 <texto>'));
    try {
      const res = await client.get('/v1/figurinhas/texto', { q: query }, { responseType: 'arraybuffer' });
      const media = await resolveMediaBuffer(res.data, res.headers);
      await sock.sendMessage(from, { sticker: media.buffer }, { quoted: msg });
    } catch (err) {
      return reply(theme.error(`Erro ao gerar figurinha: ${err.message}`));
    }
  }
};