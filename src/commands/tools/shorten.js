const client = require('../../api/client');
const routes = require('../../api/routes');
const theme = require('../../utils/theme');

module.exports = {
  name: 'encurtar',
  description: 'Encurta uma URL longa',
  category: 'tools',
  aliases: ['shorten'],
  async execute({ query, reply }) {
    if (!query || !/^https?:\/\//.test(query)) return reply(theme.error('Uso: /encurtar https://exemplo.com'));
    try {
      const res = await client.get(routes.SHORTEN, { url: query });
      const data = res.data?.data || res.data;
      return reply(theme.box('LINK ENCURTADO', [JSON.stringify(data, null, 2).slice(0, 600)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};