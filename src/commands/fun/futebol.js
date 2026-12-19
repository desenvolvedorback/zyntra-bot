const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'futebol',
  description: 'Mostra jogos e notícias de futebol',
  category: 'fun',
  aliases: ['jogos'],
  async execute({ query, reply }) {
    try {
      const res = await client.get(routes.FUTEBOL_JOGOS, query ? { liga: query } : {});
      const data = res.data?.data || res.data;
      return reply(theme.box('FUTEBOL • JOGOS', [JSON.stringify(data, null, 2).slice(0, 1400)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};