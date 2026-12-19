const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'placa',
  description: 'Consulta dados públicos de veículo pela placa',
  category: 'tools',
  aliases: [],
  async execute({ query, reply }) {
    const placa = query.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
    if (placa.length < 7) return reply(theme.error('Uso: /placa ABC1D23'));
    try {
      const res = await client.get(routes.PLACA, { placa });
      const data = res.data?.data || res.data;
      return reply(theme.box(`PLACA ${placa}`, [JSON.stringify(data, null, 2).slice(0, 1200)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};