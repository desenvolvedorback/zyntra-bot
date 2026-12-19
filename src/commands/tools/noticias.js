const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'noticias',
  description: 'Busca notícias recentes via Zyntra API',
  category: 'tools',
  aliases: ['news'],
  async execute({ query, reply }) {
    try {
      const res = query
        ? await client.get(routes.NOTICIAS_BUSCA, { q: query })
        : await client.get(routes.NOTICIAS_GOOGLE, { language: 'pt', country: 'BR' });
      const data = res.data?.data || res.data;
      return reply(theme.box(query ? `NOTÍCIAS • ${query.toUpperCase()}` : 'NOTÍCIAS • BRASIL', [JSON.stringify(data, null, 2).slice(0, 1400)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};