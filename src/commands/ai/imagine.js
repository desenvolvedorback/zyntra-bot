const client = require('../../api/client');
const theme = require('../../utils/theme');
const { resolveMediaBuffer } = require('../../utils/media');

module.exports = {
  name: 'imagine',
  description: 'Gera uma imagem com Inteligência Artificial',
  category: 'ai',
  aliases: ['imgai', 'gerarimg'],
  async execute({ sock, msg, from, query, reply }) {
    if (!query) return reply(theme.error('Uso: /imagine <descrição da imagem>'));
    try {
      const res = await client.get('/v1/ai/image', { prompt: query }, { responseType: 'arraybuffer' });
      const media = await resolveMediaBuffer(res.data, res.headers);
      await sock.sendMessage(
        from,
        { image: media.buffer, caption: theme.ok(`Imagem gerada para: *${query}*`) },
        { quoted: msg }
      );
    } catch (err) {
      return reply(theme.error(`Erro ao gerar imagem: ${err.message}`));
    }
  }
};