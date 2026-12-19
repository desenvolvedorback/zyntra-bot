const client = require('../../api/client');
const theme = require('../../utils/theme');

module.exports = {
  name: 'perfilff',
  description: 'Consulta perfil de Free Fire por ID',
  category: 'fun',
  aliases: ['ff', 'stalkff'],
  async execute({ query, reply }) {
    const id = query.replace(/\D/g, '');
    if (!id) return reply(theme.error('Uso: /perfilff <ID do jogador>'));
    try {
      const res = await client.get('/v1/games/ff/perfil', { id });
      const payload = res.data?.data || res.data;
      return reply(theme.box(`FREE FIRE • ID ${id}`, [JSON.stringify(payload, null, 2).slice(0, 1200)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};