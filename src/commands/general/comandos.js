const { listCommands } = require('../../handlers/commands');
const env = require('../../config/env');
const theme = require('../../utils/theme');

module.exports = {
  name: 'comandos',
  description: 'Conta quantos comandos e aliases únicos o bot possui',
  category: 'general',
  aliases: ['totalcmds', 'totalcomandos', 'cmds'],
  async execute({ reply }) {
    const commands = listCommands();
    const byCategory = {};
    const seen = new Set();
    const duplicates = [];

    let totalMain = 0;
    let totalAliases = 0;

    for (const cmd of commands) {
      const cat = (cmd.category || 'outros').toUpperCase();
      if (!byCategory[cat]) byCategory[cat] = { main: 0, aliases: 0 };

      const mainKey = cmd.name.toLowerCase();
      if (seen.has(mainKey)) {
        duplicates.push(mainKey);
      } else {
        seen.add(mainKey);
        totalMain += 1;
        byCategory[cat].main += 1;
      }

      if (Array.isArray(cmd.aliases)) {
        for (const al of cmd.aliases) {
          const alKey = al.toLowerCase();
          if (seen.has(alKey)) {
            duplicates.push(alKey);
          } else {
            seen.add(alKey);
            totalAliases += 1;
            byCategory[cat].aliases += 1;
          }
        }
      }
    }

    const totalUnique = totalMain + totalAliases;
    const prefix = env.prefix || '!';

    const lines = [
      `📦 *Módulos (comandos base):* ${totalMain}`,
      `🔁 *Aliases únicos:* ${totalAliases}`,
      `⚡ *Total único utilizável:* ${totalUnique}`,
      ''
    ];

    if (duplicates.length > 0) {
      lines.push(`⚠️ *Conflitos detectados (${duplicates.length}):* ${[...new Set(duplicates)].join(', ')}`, '');
    }

    lines.push('*Por categoria:*');
    for (const [cat, counts] of Object.entries(byCategory).sort()) {
      lines.push(`▸ *${cat}:* ${counts.main} base • ${counts.aliases} aliases (${counts.main + counts.aliases} total)`);
    }

    lines.push('', `Use \`${prefix}menu\` para ver a lista de comandos.`);

    return reply(theme.box('CONTAGEM DE COMANDOS', lines));
  }
};