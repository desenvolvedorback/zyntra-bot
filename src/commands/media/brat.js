const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');
const { fetchMediaBuffer } = require('../../utils/media');

module.exports = {
  name: 'brat',
  description: 'Cria figurinha no estilo brat',
  category: 'media',
  aliases: [],
  async execute({ sock, msg, from, query, reply }) {
    if (!query) return reply(theme.error('Uso: /brat <texto>'));
    try {
      const res = await client.get(routes.FIG_BRAT, { text: query, q: query });
      const imgUrl = res.data?.imagem || res.data?.data?.imagem || res.data?.url;

      if (!imgUrl) {
        return reply(theme.error('A API não retornou a URL da figurinha Brat.'));
      }

      const media = await fetchMediaBuffer(imgUrl);
      await sock.sendMessage(from, { sticker: media.buffer }, { quoted: msg });
    } catch (err) {
      return reply(theme.error(`Erro ao gerar figurinha: ${err.message}`));
    }
  }
};