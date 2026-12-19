const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'logo',
  description: 'Cria logo neon com texto',
  category: 'fun',
  aliases: ['logoneon'],
  async execute({ sock, msg, from, query, reply }) {
    if (!query) return reply(theme.error('Uso: /logo texto1 | texto2'));
    const [t1, t2] = query.split('|').map((s) => s.trim());
    try {
      const res = await client.get(
        routes.LOGO_NEON,
        { texto1: t1, texto2: t2 || 'ZYNTRA' },
        { responseType: 'arraybuffer' }
      );
      await sock.sendMessage(from, { image: Buffer.from(res.data), caption: theme.ok('Logo gerada!') }, { quoted: msg });
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};