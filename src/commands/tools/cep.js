const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'cep',
  description: 'Consulta endereço por CEP via Zyntra API',
  category: 'tools',
  aliases: [],
  async execute({ query, reply }) {
    const cep = query.replace(/\D/g, '');
    if (cep.length !== 8) return reply(theme.error('Uso: /cep 01001000'));
    try {
      const res = await client.get(routes.CEP, { cep });
      return reply(theme.box(`CEP ${cep}`, [JSON.stringify(res.data, null, 2).slice(0, 800)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};