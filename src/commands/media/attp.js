const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');
const { fetchMediaBuffer } = require('../../utils/media');

module.exports = {
  name: 'attp',
  description: 'Cria figurinha de texto animado colorido',
  category: 'media',
  aliases: ['ttp'],
  async execute({ sock, msg, from, query, reply }) {
    if (!query) return reply(theme.error('Uso: /attp <texto>'));
    try {
      const res = await client.get(routes.FIG_ATTP, { q: query });
      const stickerUrl = res.data?.data?.sticker_url;

      if (!stickerUrl) {
        return reply(theme.error('A API não retornou a URL da figurinha ATTP.'));
      }

      const media = await fetchMediaBuffer(stickerUrl);
      await sock.sendMessage(from, { sticker: media.buffer }, { quoted: msg });
    } catch (err) {
      return reply(theme.error(`Erro ao gerar figurinha: ${err.message}`));
    }
  }
};