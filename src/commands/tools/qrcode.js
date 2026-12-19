const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'qrcode',
  description: 'Gera um QR Code a partir de um texto ou link',
  category: 'tools',
  aliases: ['qr'],
  async execute({ sock, msg, from, query, reply }) {
    if (!query) return reply(theme.error('Uso: /qrcode <texto ou link>'));
    try {
      const res = await client.get(routes.QRCODE, { text: query, size: 512 }, { responseType: 'arraybuffer' });
      await sock.sendMessage(from, { image: Buffer.from(res.data), caption: theme.ok('QR Code gerado!') }, { quoted: msg });
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};