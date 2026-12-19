// src/commands/general/documentacao.js
const theme = require('../../utils/theme');
module.exports = {
  name: 'documentacao',
  description: 'Link da documentação oficial da Zyntra API',
  category: 'general',
  aliases: ['docs'],
  async execute({ reply }) {
    return reply(theme.box('DOCUMENTAÇÃO', [
      'Docs: https://zyntra-api-eosin.vercel.app/#docs',
      'OpenAPI: https://zyntra-api-eosin.vercel.app/openapi.json'
    ]));
  }
};