const client = require('../../api/client');
const theme = require('../../utils/theme');
const { fetchMediaBuffer } = require('../../utils/media');

module.exports = {
  name: 'playvideo',
  description: 'Busca e baixa vídeo do YouTube via /v1/youtube/video/yt-mp4',
  category: 'media',
  aliases: ['ytmp4', 'video', 'pv'],
  async execute({ sock, msg, from, query, reply }) {
    if (!query) return reply(theme.error('Uso: /playvideo <nome ou link do YouTube>'));
    try {
      const isUrl = /^https?:\/\//.test(query);
      const res = await client.get(
        '/v1/youtube/video/yt-mp4',
        isUrl ? { url: query } : { q: query }
      );

      const info = res.data?.data?.resultado || res.data?.resultado || res.data?.data;
      const videoUrl = info?.download_url || info?.video || info?.url;

      if (!videoUrl) {
        return reply(theme.error('Não foi possível encontrar o link de vídeo para essa busca.'));
      }

      const caption = theme.box('ZYNTRA PLAY • VÍDEO', [
        `🎬 *Título:* ${info.title || 'Sem título'}`,
        info.canal ? `👤 *Canal:* ${info.canal}` : '',
        info.duration ? `⏱ *Duração:* ${info.duration}` : '',
        info.views_formatado ? `👁 *Visualizações:* ${info.views_formatado}` : '',
        info.quality ? `📺 *Qualidade:* ${info.quality} (${info.ext || 'mp4'})` : '',
        info.url ? `🔗 *Link:* ${info.url}` : '',
        '',
        '_Baixando e enviando o vídeo, aguarde..._'
      ].filter(Boolean));

      const thumbUrl = info.thumbnail || info.image;
      if (thumbUrl) {
        try {
          const thumb = await fetchMediaBuffer(thumbUrl);
          await sock.sendMessage(
            from,
            { image: thumb.buffer, caption },
            { quoted: msg }
          );
        } catch {
          await reply(caption);
        }
      } else {
        await reply(caption);
      }

      const media = await fetchMediaBuffer(videoUrl);
      await sock.sendMessage(
        from,
        {
          video: media.buffer,
          mimetype: 'video/mp4',
          caption: theme.ok(`*${info.title || 'Vídeo'}*`),
          fileName: `${(info.title || 'video').replace(/[^\w\s-]/g, '').trim()}.${info.ext || 'mp4'}`
        },
        { quoted: msg }
      );
    } catch (err) {
      return reply(theme.error(`Não foi possível obter o vídeo: ${err.message}`));
    }
  }
};
