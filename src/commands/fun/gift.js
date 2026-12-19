const client = require('../../api/client');
const theme = require('../../utils/theme');

const GIFT_ROUTES = {
  gamepass: '/v1/scrapper/gift-gamepass',
  netflix: '/v1/scrapper/gift-netflix',
  playstation: '/v1/scrapper/gift-playstation',
  playstore: '/v1/scrapper/gift-playstore',
  psn: '/v1/scrapper/gift-psn',
  roblox: '/v1/scrapper/gift-roblox',
  spotify: '/v1/scrapper/gift-spotify',
  steam: '/v1/scrapper/gift-steam',
  xbox: '/v1/scrapper/gift-xbox',
  xcloud: '/v1/scrapper/gift-xcloud'
};

module.exports = {
  name: 'gift',
  description: 'Gera códigos de demonstração de Gift Cards',
  category: 'fun',
  aliases: ['giftcard', 'gamepass', 'netflix', 'psn', 'playstore', 'roblox', 'spotify', 'steam', 'xbox', 'xcloud'],
  async execute({ msg, args, reply }) {
    const rawText = (
      msg.message?.conversation ||
      msg.message?.extendedTextMessage?.text ||
      ''
    ).trim();

    const firstWord = rawText.split(/\s+/)[0].replace(/^[^a-zA-Z0-9]+/, '').toLowerCase();
    let type = GIFT_ROUTES[firstWord] ? firstWord : (args.shift() || '').toLowerCase();

    if (!type || !GIFT_ROUTES[type]) {
      return reply(theme.box('GIFT CARDS (DEMO)', [
        `Uso: \`/gift <tipo> [quantidade] [valor]\``,
        `Ou direto: \`/gamepass 3 3 Meses\``,
        '',
        `🎮 *Tipos disponíveis:*`,
        Object.keys(GIFT_ROUTES).map((k) => `• ${k}`).join('\n┃ ')
      ]));
    }

    // Se o primeiro argumento for número, é a quantidade (amount)
    let amount = 1;
    let valor = '';
    if (args.length > 0 && /^\d+$/.test(args[0])) {
      amount = Math.min(10, Math.max(1, Number(args.shift())));
    }
    valor = args.join(' ').trim();

    try {
      const params = { amount };
      if (valor) params.valor = valor;

      const res = await client.get(GIFT_ROUTES[type], params);
      const data = res.data?.data || res.data;

      if (!data) {
        return reply(theme.error('A API não retornou dados para esse gift card.'));
      }

      const results = Array.isArray(data.results) && data.results.length > 0
        ? data.results
        : data.code
          ? [{ code: data.code, valor: data.valor, plataforma: data.plataforma, redeem_url: data.redeem_url }]
          : [];

      const lines = [
        `🎁 *Serviço:* ${data.service || type.toUpperCase()}`,
        `🖥 *Plataforma:* ${data.plataforma || 'N/A'}`,
        `💎 *Valor:* ${data.valor || valor || 'Padrão'}`,
        `🔢 *Quantidade:* ${data.amount || results.length}`,
        ''
      ];

      if (results.length > 0) {
        lines.push('*Códigos gerados:*');
        results.forEach((item, idx) => {
          lines.push(`${idx + 1}. \`${item.code}\``);
        });
      }

      if (data.redeem_url) {
        lines.push('', `🔗 *Resgate:* ${data.redeem_url}`);
      }

      if (data.notice) {
        lines.push('', `⚠️ _${data.notice}_`);
      }

      return reply(theme.box(`GIFT • ${type.toUpperCase()}`, lines));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};
