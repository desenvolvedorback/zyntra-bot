const client = require('../../api/client');
const theme = require('../../utils/theme');
const { resolveMediaBuffer } = require('../../utils/media');

const LOGOS_1_TEXT = [
  '1917', '3druby', 'advancedglow', 'amongus', 'aniversario', 'blackpinklogo',
  'blood', 'cemetery', 'clouds', 'colorido', 'darkgreen', 'deleting',
  'desfoque', 'dragonball', 'effectclouds', 'estrelas', 'flag', 'flag3d',
  'freecreate', 'frozen', 'galaxy', 'galaxywallpaper', 'glitch', 'glowing',
  'grafite', 'grafite2', 'halloween', 'horror', 'joker',
  'ligatures', 'lighteffects', 'logomaker', 'luxurygold', 'makingneon', 'metal3d',
  'multicoloredneon', 'naruto', 'neondevil', 'neonglitch', 'papercut',
  'pixelglitch', 'royal', 'sandsummer', 'summerbeach', 'sunset', 'typography',
  'underwater', 'watercolor', 'wooden3d', 'write', 'zombie'
];

const LOGOS_2_TEXT = [
  'amongus2', 'avengers', 'blackpink2', 'buoys', 'captainamerica', 'deadpool',
  'graffiti', 'lattering', 'neon', 'pornhub', 'space3d', 'steel', 'stone3d',
  'thor', 'vintage', 'wolf', 'wood'
];

const ALL_LOGOS = [...LOGOS_1_TEXT, ...LOGOS_2_TEXT];

module.exports = {
  name: 'logo',
  description: 'Gera logos estilizadas com todos os estilos da Zyntra API',
  category: 'fun',
  aliases: ['logos', 'logostatus', ...ALL_LOGOS],
  async execute({ sock, msg, from, args, reply }) {
    const rawText = (
      msg.message?.conversation ||
      msg.message?.extendedTextMessage?.text ||
      ''
    ).trim();

    const firstWord = rawText.split(/\s+/)[0].replace(/^[^a-zA-Z0-9]+/, '').toLowerCase();

    if (firstWord === 'logostatus') {
      try {
        const res = await client.get('/v1/logo/status');
        return reply(theme.box('LOGOS • STATUS', [
          JSON.stringify(res.data?.data || res.data, null, 2).slice(0, 1200)
        ]));
      } catch (err) {
        return reply(theme.error(err.message));
      }
    }

    let style = '';
    if (ALL_LOGOS.includes(firstWord)) {
      style = firstWord;
    } else {
      const sub = (args.shift() || '').toLowerCase();
      if (!sub || sub === 'lista') {
        return reply(theme.box('LOGOS • TODOS OS ESTILOS', [
          'Uso 1 texto: `/naruto Zyntra` ou `/logo naruto Zyntra`',
          'Uso 2 textos: `/neon Zyntra | Bot` ou `/logo neon Zyntra | Bot`',
          '',
          `*1 texto (${LOGOS_1_TEXT.length}):*`,
          LOGOS_1_TEXT.join(' • '),
          '',
          `*2 textos (${LOGOS_2_TEXT.length}):*`,
          LOGOS_2_TEXT.join(' • '),
          '',
          'Status: `/logostatus`'
        ]));
      }
      style = sub;
    }

    if (!ALL_LOGOS.includes(style)) {
      return reply(theme.error(`Estilo de logo não encontrado: *${style}*.\nUse \`/logo lista\` para ver todos.`));
    }

    const input = args.join(' ').trim();
    if (!input) {
      const exemplo = LOGOS_2_TEXT.includes(style) ? `/${style} texto1 | texto2` : `/${style} texto`;
      return reply(theme.error(`Uso: \`${exemplo}\``));
    }

    let params = {};
    if (LOGOS_2_TEXT.includes(style)) {
      const [t1, t2] = input.split('|').map((s) => s.trim());
      params = { texto1: t1, texto2: t2 || 'ZYNTRA' };
    } else {
      params = { q: input };
    }

    try {
      const res = await client.get(`/v1/logo/${style}`, params, { responseType: 'arraybuffer' });
      const media = await resolveMediaBuffer(res.data, res.headers);
      await sock.sendMessage(
        from,
        {
          image: media.buffer,
          caption: theme.ok(`Logo *${style.toUpperCase()}* gerada!`)
        },
        { quoted: msg }
      );
    } catch (err) {
      return reply(theme.error(`Erro ao gerar logo (${style}): ${err.message}`));
    }
  }
};