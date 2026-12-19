const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'wiki',
  description: 'Pesquisa na Wikipédia',
  category: 'tools',
  aliases: ['wikipedia'],
  async execute({ query, reply }) {
    if (!query) return reply(theme.error('Uso: /wiki Inteligência Artificial'));
    try {
      const res = await client.get(routes.WIKI, { q: query });
      const data = res.data?.data || res.data;
      return reply(theme.box(`WIKIPÉDIA • ${query}`, [JSON.stringify(data, null, 2).slice(0, 1400)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};