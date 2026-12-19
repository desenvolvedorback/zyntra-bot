const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'whois',
  description: 'Consulta informações WHOIS de um domínio',
  category: 'tools',
  aliases: [],
  async execute({ query, reply }) {
    if (!query) return reply(theme.error('Uso: /whois google.com'));
    try {
      const res = await client.get(routes.WHOIS, { domain: query });
      const data = res.data?.data || res.data;
      return reply(theme.box(`WHOIS • ${query}`, [JSON.stringify(data, null, 2).slice(0, 1400)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};