const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'ddd',
  description: 'Consulta estado e cidades de um DDD',
  category: 'tools',
  aliases: [],
  async execute({ query, reply }) {
    const ddd = query.replace(/\D/g, '');
    if (ddd.length !== 2) return reply(theme.error('Uso: /ddd 11'));
    try {
      const res = await client.get(routes.DDD, { ddd });
      const data = res.data?.data || res.data;
      const lista = Array.isArray(data.cidades)
        ? data.cidades
        : Array.isArray(data.cities)
          ? data.cities
          : [];

      const total = lista.length;
      const cidadesTexto = total > 0 ? lista.join(', ') : 'N/A';

      return reply(theme.box(`DDD ${data.ddd || ddd}`, [
        `📍 *Estado:* ${data.estado || data.state || 'N/A'}`,
        `🏙 *Total de cidades:* ${total}`,
        `📌 *Cidades:* ${cidadesTexto}`
      ]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};