// src/commands/general/planos.js
const theme = require('../../utils/theme');
module.exports = {
  name: 'planos',
  description: 'Link oficial de planos da Zyntra API',
  category: 'general',
  aliases: ['assinar'],
  async execute({ reply }) {
    return reply(theme.box('PLANOS ZYNTRA API', ['https://zyntra-api-eosin.vercel.app/#planos']));
  }
};