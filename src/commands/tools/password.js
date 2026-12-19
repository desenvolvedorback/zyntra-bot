const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'senha',
  description: 'Gera uma senha segura',
  category: 'tools',
  aliases: ['password'],
  async execute({ query, reply }) {
    const len = Number(query) || 16;
    try {
      const res = await client.get(routes.PASSWORD, { len });
      const data = res.data?.data || res.data;
      return reply(theme.box('GERADOR DE SENHA', [JSON.stringify(data, null, 2).slice(0, 500)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};