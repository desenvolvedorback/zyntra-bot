const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'biblia',
  description: 'Busca versículos bíblicos',
  category: 'fun',
  aliases: ['versiculo'],
  async execute({ query, reply }) {
    if (!query) return reply(theme.error('Uso: /biblia Salmos 23'));
    try {
      const res = await client.get(routes.BIBLIA, { q: query });
      const data = res.data?.data || res.data;
      return reply(theme.box(`BÍBLIA • ${query}`, [JSON.stringify(data, null, 2).slice(0, 1400)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};