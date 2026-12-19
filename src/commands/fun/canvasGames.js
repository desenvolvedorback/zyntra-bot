const client = require('../../api/client');
const theme = require('../../utils/theme');
const { resolveMediaBuffer } = require('../../utils/media');

const GAME_ROUTES = {
  jokenpo: '/v1/canvas/jokenpo',
  velha: '/v1/canvas/games/velha',
  tictactoe: '/v1/canvas/games/tictactoe',
  forca: '/v1/canvas/games/forca',
  quiz: '/v1/canvas/games/quiz',
  wordle: '/v1/canvas/games/wordle',
  memory: '/v1/canvas/games/memory',
  roulette: '/v1/canvas/games/roulette',
  scoreboard: '/v1/canvas/games/scoreboard',
  duo: '/v1/canvas/social/duo',
  friendship: '/v1/canvas/social/friendship',
  compare: '/v1/canvas/social/compare',
  vip: '/v1/canvas/social/vip',
  achievement: '/v1/canvas/social/achievement',
  presentation: '/v1/canvas/social/presentation',
  thanks: '/v1/canvas/social/thanks',
  welcome: '/v1/canvas/messages/welcome',
  goodbye: '/v1/canvas/messages/goodbye',
  profile: '/v1/canvas/messages/profile',
  ranking: '/v1/canvas/messages/ranking',
  xp: '/v1/canvas/messages/xp',
  conquistas: '/v1/canvas/messages/conquistas'
};

module.exports = {
  name: 'canvasgame',
  description: 'Gera imagens de canvas de brincadeiras, jogos e social',
  category: 'fun',
  aliases: Object.keys(GAME_ROUTES),
  async execute({ sock, msg, from, args, reply }) {
    const rawText = (
      msg.message?.conversation ||
      msg.message?.extendedTextMessage?.text ||
      ''
    ).trim();

    const firstWord = rawText.split(/\s+/)[0].replace(/^[^a-zA-Z0-9]+/, '').toLowerCase();
    const type = GAME_ROUTES[firstWord] ? firstWord : (args.shift() || '').toLowerCase();

    if (!type || !GAME_ROUTES[type]) {
      return reply(theme.box('CANVAS • BRINCADEIRAS & SOCIAL', [
        `Uso: \`/${Object.keys(GAME_ROUTES)[0]} <texto>\` ou \`/canvasgame <tipo> <texto>\``,
        '',
        `🎮 *Disponíveis:*`,
        Object.keys(GAME_ROUTES).join(' • ')
      ]));
    }

    const inputText = args.join(' ').trim();
    const pushName = msg.pushName || 'Jogador';
    const [titleOrUser, subtitleOrText] = inputText.split('|').map((s) => s.trim());

    let avatarUrl;
    try {
      const target = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]
        || msg.key.participant
        || msg.key.remoteJid;
      avatarUrl = await sock.profilePictureUrl(target, 'image');
    } catch {}

    const payload = {
      username: titleOrUser || pushName,
      title: titleOrUser || type.toUpperCase(),
      subtitle: subtitleOrText || 'ZYNTRA BOT',
      text: inputText || pushName
    };
    if (avatarUrl) payload.avatarUrl = avatarUrl;

    try {
      const res = await client.post(GAME_ROUTES[type], payload, { responseType: 'arraybuffer' });
      const media = await resolveMediaBuffer(res.data, res.headers);
      await sock.sendMessage(
        from,
        { image: media.buffer, caption: theme.ok(`Canvas *${type.toUpperCase()}* gerado!`) },
        { quoted: msg }
      );
    } catch (err) {
      return reply(theme.error(`Erro no canvas ${type}: ${err.message}`));
    }
  }
};