const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'github',
  description: 'Busca usuário ou repositório no GitHub',
  category: 'tools',
  aliases: ['gh'],
  async execute({ query, reply }) {
    if (!query) return reply(theme.error('Uso: /github octocat'));
    try {
      const res = await client.get(routes.GITHUB, { q: query });
      const data = res.data?.data || res.data;
      return reply(theme.box(`GITHUB • ${query}`, [JSON.stringify(data, null, 2).slice(0, 1400)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};