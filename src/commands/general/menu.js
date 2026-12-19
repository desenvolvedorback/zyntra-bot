const { listCommands } = require('../../handlers/commands');
const env = require('../../config/env');
const theme = require('../../utils/theme');

module.exports = {
  name: 'menu',
  description: 'Exibe todos os comandos disponíveis do Zyntra Bot',
  category: 'general',
  aliases: ['ajuda', 'help'],
  async execute({ args, reply }) {
    const prefix = env.prefix || '!';
    const commands = listCommands();
    const filtro = (args[0] || '').toLowerCase();

    const seen = new Set();
    const grouped = {};

    for (const cmd of commands) {
      const cat = (cmd.category || 'outros').toUpperCase();
      if (!grouped[cat]) grouped[cat] = [];

      const mainKey = cmd.name.toLowerCase();
      if (!seen.has(mainKey)) {
        seen.add(mainKey);
        grouped[cat].push(`${prefix}${cmd.name}`);
      }

      if (Array.isArray(cmd.aliases)) {
        for (const al of cmd.aliases) {
          const alKey = al.toLowerCase();
          if (!seen.has(alKey)) {
            seen.add(alKey);
            grouped[cat].push(`${prefix}${al}`);
          }
        }
      }
    }

    if (filtro && grouped[filtro.toUpperCase()]) {
      const cat = filtro.toUpperCase();
      const lista = grouped[cat];
      return reply(theme.box(`MENU • ${cat} (${lista.length})`, [
        lista.join(' • ')
      ]));
    }

    const lines = [
      `▸ *MENU COMPLETO*`,
      `_Dica: use ${prefix}menu <categoria> para filtrar_`,
      ''
    ];

    let total = 0;
    for (const cat of Object.keys(grouped).sort()) {
      const lista = grouped[cat];
      total += lista.length;
      lines.push(`*${cat}* (${lista.length})`);
      lines.push(`▸ ${lista.join(' • ')}`);
      lines.push('');
    }

    lines.push(`⚡ *Total único:* ${total} comandos e aliases`);
    lines.push(`_Powered by ZYNTRA API • zyntra-api-eosin.vercel.app_`);

    return reply(theme.box('ZYNTRA BOT', lines));
  }
};