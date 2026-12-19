const client = require('../../api/client');
const theme = require('../../utils/theme');
const { fetchMediaBuffer } = require('../../utils/media');

module.exports = {
  name: 'play',
  description: 'Busca e baixa áudio do YouTube com capa e informações completas',
  category: 'media',
  aliases: ['musica', 'yt'],
  async execute({ sock, msg, from, query, reply }) {
    if (!query) return reply(theme.error('Uso: /play <nome ou link do YouTube>'));
    try {
      const isUrl = /^https?:\/\//.test(query);
      const res = await client.get('/v1/youtube/audio/yt-mp3', isUrl ? { url: query } : { q: query });
      const info = res.data?.data?.resultado;
      const audioUrl = info?.download_url || info?.audio;

      if (!info || !audioUrl) {
        return reply(theme.error('Não foi possível encontrar o link de áudio dessa música.'));
      }

      const caption = theme.box('ZYNTRA PLAY • YOUTUBE', [
        `🎵 *Título:* ${info.title || 'Sem título'}`,
        `👤 *Canal:* ${info.canal || 'Desconhecido'}`,
        `⏱ *Duração:* ${info.duration || 'N/A'}`,
        `👁 *Visualizações:* ${info.views_formatado || 'N/A'}`,
        `🎧 *Qualidade:* ${info.bitrate || 'N/A'} (${info.ext || 'mp3'})`,
        `🔗 *Link:* ${info.url || query}`,
        '',
        '_Baixando e enviando o áudio, aguarde..._'
      ]);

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

      // Agora fetchMediaBuffer já envia automaticamente o header x-api-key para a Zyntra API
      const media = await fetchMediaBuffer(audioUrl);
      await sock.sendMessage(
        from,
        {
          audio: media.buffer,
          mimetype: 'audio/mpeg',
          ptt: false,
          fileName: `${(info.title || 'audio').replace(/[^\w\s-]/g, '').trim()}.${info.ext || 'mp3'}`
        },
        { quoted: msg }
      );
    } catch (err) {
      return reply(theme.error(`Não foi possível obter o áudio: ${err.message}`));
    }
  }
};