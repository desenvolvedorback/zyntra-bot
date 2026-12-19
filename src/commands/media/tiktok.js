const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');
const { fetchMediaBuffer } = require('../../utils/media');

module.exports = {
  name: 'tiktok',
  description: 'Baixa vídeo do TikTok sem marca d’água',
  category: 'media',
  aliases: ['tt'],
  async execute({ sock, msg, from, query, reply }) {
    if (!query) return reply(theme.error('Uso: /tiktok <link>'));
    try {
      const res = await client.get(routes.TT_DOWNLOAD, { url: query });
      const url = res.data?.url || res.data?.video || res.data?.result?.url;
      if (!url) return reply(theme.error('Vídeo não encontrado.'));
      const media = await fetchMediaBuffer(url);
      await sock.sendMessage(from, { video: media.buffer, caption: theme.ok('TikTok baixado!') }, { quoted: msg });
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};