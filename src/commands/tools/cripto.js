const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'cripto',
  description: 'Consulta cotações de criptomoedas',
  category: 'tools',
  aliases: ['btc', 'crypto'],
  async execute({ query, reply }) {
    try {
      const currency = (query || 'BRL').toUpperCase();
      const res = await client.get(routes.CRIPTO, { limit: 10, currency });
      const data = res.data?.data || res.data;
      return reply(theme.box(`CRIPTO (${currency})`, [JSON.stringify(data, null, 2).slice(0, 1400)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};