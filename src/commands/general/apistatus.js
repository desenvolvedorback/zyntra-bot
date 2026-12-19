const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'apistatus',
  description: 'Consulta o status real da Zyntra API',
  category: 'general',
  aliases: ['statusapi'],
  async execute({ reply }) {
    try {
      const res = await client.post(routes.STATUS, {});
      return reply(theme.box('ZYNTRA API STATUS', [`HTTP: ${res.status}`, `Dados: ${JSON.stringify(res.data).slice(0, 400)}`]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};