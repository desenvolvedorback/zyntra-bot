const client = require('../../api/client');
const theme = require('../../utils/theme');
const { resolveMediaBuffer } = require('../../utils/media');

module.exports = {
  name: 'api',
  description: 'Executa qualquer endpoint da Zyntra API: /api /v1/... param=valor',
  category: 'general',
  aliases: ['zyntra'],
  async execute({ sock, msg, from, args, reply }) {
    const endpoint = args.shift();
    if (!endpoint || !endpoint.startsWith('/v1/')) {
      return reply(theme.error('Uso: /api /v1/consultas/cep cep=01001000\nDocs: https://zyntra-api-eosin.vercel.app/#docs'));
    }

    const params = {};
    for (const part of args) {
      const eq = part.indexOf('=');
      if (eq > 0) {
        const k = part.slice(0, eq);
        const v = part.slice(eq + 1);
        params[k] = v;
      }
    }

    try {
      const res = await client.get(endpoint, params, { responseType: 'arraybuffer' });
      const contentType = String(res.headers['content-type'] || '');

      if (contentType.startsWith('image/')) {
        const media = await resolveMediaBuffer(res.data, res.headers);
        return sock.sendMessage(from, { image: media.buffer, mimetype: contentType }, { quoted: msg });
      }
      if (contentType.startsWith('audio/')) {
        const media = await resolveMediaBuffer(res.data, res.headers);
        return sock.sendMessage(from, { audio: media.buffer, mimetype: contentType }, { quoted: msg });
      }
      if (contentType.startsWith('video/')) {
        const media = await resolveMediaBuffer(res.data, res.headers);
        return sock.sendMessage(from, { video: media.buffer, mimetype: contentType }, { quoted: msg });
      }

      const text = Buffer.from(res.data).toString('utf8');
      return reply(theme.box(`API • ${endpoint}`, [text.slice(0, 1500)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};