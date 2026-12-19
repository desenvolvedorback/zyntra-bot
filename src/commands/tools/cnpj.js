const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'cnpj',
  description: 'Consulta dados públicos de um CNPJ',
  category: 'tools',
  aliases: [],
  async execute({ query, reply }) {
    const cnpj = query.replace(/\D/g, '');
    if (cnpj.length !== 14) return reply(theme.error('Uso: /cnpj 00000000000191'));
    try {
      const res = await client.get(routes.CNPJ, { cnpj });
      return reply(theme.box(`CNPJ ${cnpj}`, [JSON.stringify(res.data, null, 2).slice(0, 900)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};