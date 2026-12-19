const client = require('../../api/client');
const theme = require('../../utils/theme');
const { resolveMediaBuffer } = require('../../utils/media');

module.exports = {
  name: 'fish',
  description: 'Gera áudio com voz Fish Audio IA (/v1/ai/fish) ou verifica status (/aistatus)',
  category: 'ai',
  aliases: ['fishaudio', 'aistatus'],
  async execute({ sock, msg, from, args, reply }) {
    const rawText = (
      msg.message?.conversation ||
      msg.message?.extendedTextMessage?.text ||
      ''
    ).trim();

    const firstWord = rawText.split(/\s+/)[0].replace(/^[^a-zA-Z0-9]+/, '').toLowerCase();

    if (firstWord === 'aistatus') {
      try {
        const res = await client.get('/v1/ai/status');
        return reply(theme.box('ZYNTRA AI • STATUS', [
          JSON.stringify(res.data?.data || res.data, null, 2).slice(0, 1200)
        ]));
      } catch (err) {
        return reply(theme.error(err.message));
      }
    }

    const text = args.join(' ').trim();
    if (!text) {
      return reply(theme.error('Uso: /fish <texto> (opcional: | <voice> | <format>)'));
    }

    const [content, voice, format] = text.split('|').map((s) => s.trim());
    const params = { text: content };
    if (voice) params.voice = voice;
    if (format) params.format = format;

    try {
      const res = await client.get('/v1/ai/fish', params, { responseType: 'arraybuffer' });
      const media = await resolveMediaBuffer(res.data, res.headers);
      await sock.sendMessage(
        from,
        { audio: media.buffer, mimetype: 'audio/mpeg', ptt: true },
        { quoted: msg }
      );
    } catch (err) {
      return reply(theme.error(`Erro no Fish Audio: ${err.message}`));
    }
  }
};