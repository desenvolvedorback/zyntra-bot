const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');
const { fetchMediaBuffer } = require('../../utils/media');

module.exports = {
  name: 'instagram',
  description: 'Baixa reels/post do Instagram',
  category: 'media',
  aliases: ['ig'],
  async execute({ sock, msg, from, query, reply }) {
    if (!query) return reply(theme.error('Uso: /instagram <link>'));
    try {
      const res = await client.get(routes.IG_DOWNLOAD, { url: query });
      const url = res.data?.url || res.data?.video || res.data?.result?.url;
      if (!url) return reply(theme.error('Mídia não encontrada.'));
      const media = await fetchMediaBuffer(url);
      const isVideo = media.contentType.includes('video') || url.includes('.mp4');
      await sock.sendMessage(
        from,
        isVideo ? { video: media.buffer } : { image: media.buffer },
        { quoted: msg }
      );
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};