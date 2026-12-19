const env = require('../../config/env');
const theme = require('../../utils/theme');

module.exports = {
  name: 'config',
  description: 'Altera configurações do bot direto pelo WhatsApp',
  category: 'owner',
  aliases: ['cfg', 'configurar'],
  ownerOnly: true,
  async execute({ args, reply }) {
    const cfg = env.loadConfig();
    const p = env.prefix;
    const [key, ...rest] = args;
    const value = rest.join(' ').trim();

    if (!key) {
      return reply(theme.box('CONFIGURAÇÕES DO BOT', [
        `📌 *Prefixo atual:* \`${p}\``,
        `   ▸ Usar prefixo: ${cfg.prefixEnabled ? '✅ Ativado' : '❌ Desativado'}`,
        `   ▸ Mudar prefixo: \`${p}config prefix !\``,
        `   ▸ Desligar prefixo: \`${p}config prefixEnabled false\``,
        '',
        `🛡️ *Anti-spam:* ${cfg.antiSpam ? '✅ Ativado' : '❌ Desativado'}`,
        `   ▸ Mudar: \`${p}config antiSpam false\``,
        '',
        `👋 *Boas-vindas:* ${cfg.welcomeEnabled ? '✅ Ativado' : '❌ Desativado'}`,
        `   ▸ Mudar: \`${p}config welcomeEnabled false\``,
        '',
        `🚪 *Despedida:* ${cfg.goodbyeEnabled ? '✅ Ativado' : '❌ Desativado'}`,
        `   ▸ Mudar: \`${p}config goodbyeEnabled false\``,
        '',
        `🤖 *Nome do bot:* ${cfg.botName}`,
        `   ▸ Mudar: \`${p}config botName ZYNTRA BOT\``
      ]));
    }

    const allowed = ['prefix', 'prefixEnabled', 'botName', 'antiSpam', 'welcomeEnabled', 'goodbyeEnabled'];
    if (!allowed.includes(key)) {
      return reply(theme.error(`Opção inválida.\nUse uma destas: ${allowed.join(', ')}`));
    }
    if (!value) {
      return reply(theme.error(`Informe o novo valor.\nExemplo: \`${p}config ${key} ${key === 'prefix' ? '!' : 'true'}\``));
    }

    const parsed = value === 'true' ? true : value === 'false' ? false : value;
    cfg[key] = parsed;
    if (key === 'prefix') cfg.prefixOverridden = true;
    env.saveConfig(cfg);

    const display = parsed === true ? 'Ativado' : parsed === false ? 'Desativado' : parsed;
    return reply(theme.ok(`*${key}* alterado para *${display}* com sucesso!`));
  }
};