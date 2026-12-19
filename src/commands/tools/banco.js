const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'banco',
  description: 'Consulta informações de um banco pelo código',
  category: 'tools',
  aliases: [],
  async execute({ query, reply }) {
    const codigo = query.replace(/\D/g, '');
    if (!codigo) return reply(theme.error('Uso: /banco 001'));
    try {
      const res = await client.get(routes.BANCO, { codigo });
      const data = res.data?.data || res.data;
      return reply(theme.box(`BANCO ${codigo}`, [JSON.stringify(data, null, 2).slice(0, 1000)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};