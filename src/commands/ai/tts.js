const client = require('../../api/client');
const theme = require('../../utils/theme');
const { resolveMediaBuffer } = require('../../utils/media');

module.exports = {
  name: 'tts',
  description: 'Converte texto em áudio de voz com IA',
  category: 'ai',
  aliases: ['voz', 'falar'],
  async execute({ sock, msg, from, query, reply }) {
    if (!query) return reply(theme.error('Uso: /tts <texto>'));
    try {
      const res = await client.get('/v1/ai/tts', { text: query }, { responseType: 'arraybuffer' });
      const media = await resolveMediaBuffer(res.data, res.headers);
      await sock.sendMessage(
        from,
        { audio: media.buffer, mimetype: 'audio/mpeg', ptt: true },
        { quoted: msg }
      );
    } catch (err) {
      return reply(theme.error(`Erro ao gerar áudio: ${err.message}`));
    }
  }
};