const client = require('../../api/client');
const theme = require('../../utils/theme');
const { resolveMediaBuffer } = require('../../utils/media');

const CANVAS_ROUTES = {
  // Brand & Geral
  banner: '/v1/canvas/brand/banner',
  banner2: '/v1/canvas/brand/banner2',
  card: '/v1/canvas/brand/card',
  logo: '/v1/canvas/brand/logo',
  logogamer: '/v1/canvas/brand/logogamer',
  thumbnail: '/v1/canvas/brand/thumbnail',
  wallpaper: '/v1/canvas/brand/wallpaper2',
  anuncio: '/v1/canvas/brand/anuncio2',
  aniversario: '/v1/canvas/aniversario',
  attpcanvas: '/v1/canvas/attp',
  // Música
  artista: '/v1/canvas/music/artista',
  nowplaying: '/v1/canvas/music/now-playing',
  playlist: '/v1/canvas/music/playlist',
  topmusicas: '/v1/canvas/music/topmusicas',
  // Eventos
  calendar: '/v1/canvas/events/calendar',
  certificate: '/v1/canvas/events/certificate',
  countdown: '/v1/canvas/events/countdown',
  invitation: '/v1/canvas/events/invitation',
  podium: '/v1/canvas/events/podium',
  // RPG
  rpgchar: '/v1/canvas/rpg/character',
  rpgguild: '/v1/canvas/rpg/guild',
  rpginv: '/v1/canvas/rpg/inventory',
  rpgmissions: '/v1/canvas/rpg/missions',
  rpgshop: '/v1/canvas/rpg/shop',
  // Moderação & Tools
  dashboard: '/v1/canvas/moderation/dashboard',
  report: '/v1/canvas/moderation/report',
  warnings: '/v1/canvas/moderation/warnings',
  botinfo: '/v1/canvas/tools/botinfo',
  pingcanvas: '/v1/canvas/tools/ping',
  apistats: '/v1/canvas/tools/apistats',
  topcmds: '/v1/canvas/tools/topcmds'
};

const ANIMATED_ROUTES = {
  achievement: '/v1/canvas/animated/achievement',
  announcement: '/v1/canvas/animated/announcement',
  attp: '/v1/canvas/animated/attp',
  banner: '/v1/canvas/animated/banner',
  card: '/v1/canvas/animated/card',
  certificate: '/v1/canvas/animated/certificate',
  countdown: '/v1/canvas/animated/countdown',
  duo: '/v1/canvas/animated/duo',
  friendship: '/v1/canvas/animated/friendship',
  goodbye: '/v1/canvas/animated/goodbye',
  levelup: '/v1/canvas/animated/levelup',
  logo: '/v1/canvas/animated/logo',
  music: '/v1/canvas/animated/music',
  neon: '/v1/canvas/animated/neon',
  nowplaying: '/v1/canvas/animated/nowplaying',
  particles: '/v1/canvas/animated/particles',
  podium: '/v1/canvas/animated/podium',
  profile: '/v1/canvas/animated/profile',
  ranking: '/v1/canvas/animated/ranking',
  thumbnail: '/v1/canvas/animated/thumbnail',
  victory: '/v1/canvas/animated/victory',
  vip: '/v1/canvas/animated/vip',
  visualizer: '/v1/canvas/animated/visualizer',
  welcome: '/v1/canvas/animated/welcome'
};

module.exports = {
  name: 'canvas',
  description: 'Gera canvas gerais e animados da Zyntra API',
  category: 'fun',
  aliases: ['banner', 'logogamer', 'thumbnail', 'nowplaying', 'podium', 'certificate', 'levelup'],
  async execute({ sock, msg, from, args, reply }) {
    const rawText = (
      msg.message?.conversation ||
      msg.message?.extendedTextMessage?.text ||
      ''
    ).trim();

    const firstWord = rawText.split(/\s+/)[0].replace(/^[^a-zA-Z0-9]+/, '').toLowerCase();
    let isAnimated = false;
    let type = '';

    if (firstWord === 'canvas') {
      const sub = (args.shift() || '').toLowerCase();
      if (!sub || sub === 'lista') {
        return reply(theme.box('CANVAS ZYNTRA API', [
          `Uso geral: \`/canvas <tipo> título | subtítulo\``,
          `Uso animado: \`/canvas anim <tipo> título | subtítulo\``,
          '',
          `🎨 *Gerais:* ${Object.keys(CANVAS_ROUTES).join(' • ')}`,
          '',
          `✨ *Animados:* ${Object.keys(ANIMATED_ROUTES).join(' • ')}`
        ]));
      }
      if (sub === 'anim' || sub === 'animado') {
        isAnimated = true;
        type = (args.shift() || '').toLowerCase();
      } else {
        type = sub;
      }
    } else if (CANVAS_ROUTES[firstWord]) {
      type = firstWord;
    } else if (ANIMATED_ROUTES[firstWord]) {
      isAnimated = true;
      type = firstWord;
    }

    const endpoint = isAnimated ? ANIMATED_ROUTES[type] : CANVAS_ROUTES[type];
    if (!endpoint) {
      return reply(theme.error(`Tipo de canvas não encontrado: *${type || 'vazio'}*.\nUse \`/canvas lista\` para ver todos.`));
    }

    const inputText = args.join(' ').trim();
    const pushName = msg.pushName || 'Usuário';
    const [title, subtitle] = inputText.split('|').map((s) => s.trim());

    let avatarUrl;
    try {
      const target = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]
        || msg.key.participant
        || msg.key.remoteJid;
      avatarUrl = await sock.profilePictureUrl(target, 'image');
    } catch {}

    const payload = {
      title: title || pushName,
      subtitle: subtitle || 'ZYNTRA BOT',
      text: inputText || pushName,
      username: title || pushName
    };
    if (avatarUrl) payload.avatarUrl = avatarUrl;

    try {
      const res = await client.post(endpoint, payload, { responseType: 'arraybuffer' });
      const media = await resolveMediaBuffer(res.data, res.headers);
      const isVideo = media.contentType.includes('video') || media.contentType.includes('mp4');
      const isGif = media.contentType.includes('gif');

      if (isVideo || isGif) {
        await sock.sendMessage(
          from,
          { video: media.buffer, gifPlayback: isGif, caption: theme.ok(`Canvas animado *${type.toUpperCase()}*!`) },
          { quoted: msg }
        );
      } else {
        await sock.sendMessage(
          from,
          { image: media.buffer, caption: theme.ok(`Canvas *${type.toUpperCase()}* gerado!`) },
          { quoted: msg }
        );
      }
    } catch (err) {
      return reply(theme.error(`Erro no canvas ${type}: ${err.message}`));
    }
  }
};