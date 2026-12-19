const client = require('../../api/client');
const theme = require('../../utils/theme');

const EXTRA_ROUTES = {
  // Entretenimento
  filme: { path: '/v1/entretenimento/filme', param: 'q', title: 'FILME' },
  streaming: { path: '/v1/entretenimento/filme/streaming', param: 'q', title: 'STREAMING' },
  serie: { path: '/v1/entretenimento/serie', param: 'q', title: 'SÉRIE' },

  // Esportes
  espn: { path: '/v1/esporte/espn/placar', param: null, title: 'ESPN PLACAR' },
  artilheiros: { path: '/v1/esporte/futebol/artilheiros', param: 'liga', title: 'ARTILHEIROS', optional: true },
  futnoticias: { path: '/v1/esporte/futebol/noticias', param: null, title: 'FUTEBOL NOTÍCIAS' },
  tabela: { path: '/v1/esporte/futebol/tabela', param: 'liga', title: 'TABELA FUTEBOL', optional: true },
  nba: { path: '/v1/esporte/nba', param: null, title: 'NBA' },

  // Religioso
  capitulo: { path: '/v1/religioso/capitulo', param: 'q', title: 'CAPÍTULO BÍBLICO' },
  harpa: { path: '/v1/religioso/harpa', param: 'q', title: 'HARPA CRISTÃ' },
  missa: { path: '/v1/religioso/missa', param: null, title: 'LITURGIA / MISSA' },
  oracao: { path: '/v1/religioso/oracao', param: 'q', title: 'ORAÇÃO', optional: true },
  promessa: { path: '/v1/religioso/promessa', param: null, title: 'PROMESSA' },
  santo: { path: '/v1/religioso/santo', param: null, title: 'SANTO DO DIA' },
  terco: { path: '/v1/religioso/terco', param: null, title: 'TERÇO' },

  // Games & FF
  fflike: { path: '/v1/games/ff/addlike', param: 'id', title: 'FF ADD LIKE' },
  fflike2: { path: '/v1/games/ff/addlike2', param: 'id', title: 'FF ADD LIKE V2' },
  codiguin: { path: '/v1/games/ff/codiguin', param: null, title: 'FF CODIGUIN' },
  gerarnick: { path: '/v1/games/ff/gerarnick', param: 'q', title: 'FF GERAR NICK' },
  ffstalk: { path: '/v1/games/ff/stalk', param: 'id', title: 'FF STALK' },
  pokemon: { path: '/v1/games/pokemon', param: 'q', title: 'POKÉMON' },

  // Clima & Notícias extras
  previsao: { path: '/v1/weather/forecast', param: 'q', title: 'PREVISÃO DO TEMPO' },
  cnn: { path: '/v1/noticias/cnn', param: null, title: 'CNN NOTÍCIAS' },
  nasa: { path: '/v1/noticias/nasa', param: null, title: 'NASA' },

  // Scrapper & Buscas
  amazon: { path: '/v1/scrapper/amazon', param: 'q', title: 'AMAZON' },
  appstore: { path: '/v1/scrapper/appstore', param: 'q', title: 'APP STORE' },
  bing: { path: '/v1/scrapper/bing', param: 'q', title: 'BING' },
  bingimg: { path: '/v1/scrapper/bing-images', param: 'q', title: 'BING IMAGES' },
  capcut: { path: '/v1/scrapper/capcut', param: 'url', title: 'CAPCUT' },
  facebook: { path: '/v1/scrapper/facebook', param: 'url', title: 'FACEBOOK' },
  images: { path: '/v1/scrapper/images', param: 'q', title: 'BUSCAR IMAGENS' },
  kwai: { path: '/v1/scrapper/kwai', param: 'url', title: 'KWAI' },
  promo: { path: '/v1/scrapper/promo', param: 'q', title: 'PROMOÇÕES', optional: true },
  reddit: { path: '/v1/scrapper/reddit', param: 'q', title: 'REDDIT' },
  robloxstalk: { path: '/v1/scrapper/roblox', param: 'q', title: 'ROBLOX' },
  soundcloud: { path: '/v1/scrapper/soundcloud', param: 'q', title: 'SOUNDCLOUD' },
  spotifys: { path: '/v1/scrapper/spotify', param: 'q', title: 'SPOTIFY' },
  steams: { path: '/v1/scrapper/steam', param: 'q', title: 'STEAM' },
  stickerly: { path: '/v1/scrapper/stickerly', param: 'q', title: 'STICKERLY' },
  threads: { path: '/v1/scrapper/threads', param: 'url', title: 'THREADS' },
  trends: { path: '/v1/scrapper/trends', param: null, title: 'TRENDS' },
  twitterstalk: { path: '/v1/scrapper/twitter-stalk', param: 'q', title: 'TWITTER STALK' },
  wppgroups: { path: '/v1/scrapper/whatsapp-groups', param: 'q', title: 'GRUPOS WHATSAPP' },
  zipgit: { path: '/v1/scrapper/zipgit', param: 'url', title: 'ZIP GITHUB' },

  // Geradores & Diversão Scrapper
  fakepix: { path: '/v1/scrapper/fake-pix', param: 'q', title: 'FAKE PIX', optional: true },
  fakediscord: { path: '/v1/scrapper/fake-discord', param: 'q', title: 'FAKE DISCORD', optional: true },
  nitro: { path: '/v1/scrapper/discord-nitro', param: null, title: 'DISCORD NITRO (DEMO)' },
  giftgen: { path: '/v1/scrapper/gift-gen', param: 'q', title: 'GIFT GEN (DEMO)', optional: true },
  spamngl: { path: '/v1/scrapper/SpamNGL', param: 'q', title: 'NGL' },

  // Downloads extras
  ytsearch: { path: '/v1/youtube/search', param: 'q', title: 'YOUTUBE SEARCH' },
  ytchannel: { path: '/v1/youtube/channel', param: 'q', title: 'YOUTUBE CHANNEL' },
  ttaudiost: { path: '/v1/tiktok/audio', param: 'url', title: 'TIKTOK AUDIO' },
  ttsearch: { path: '/v1/tiktok/search', param: 'q', title: 'TIKTOK SEARCH' },
  ttuser: { path: '/v1/tiktok/user', param: 'q', title: 'TIKTOK USER' },
  iginfo: { path: '/v1/instagram/info', param: 'url', title: 'INSTAGRAM INFO' },
  mediafire: { path: '/v1/downloader/mediafire', param: 'url', title: 'MEDIAFIRE' },
  happymod: { path: '/v1/downloader/happymod', param: 'q', title: 'HAPPYMOD' },
  dlsearch: { path: '/v1/downloader/search', param: 'q', title: 'DOWNLOAD SEARCH' }
};

module.exports = {
  name: 'extras',
  description: 'Scrapper, Esportes, Entretenimento, Religioso, Games e Downloads extras',
  category: 'tools',
  aliases: Object.keys(EXTRA_ROUTES),
  async execute({ msg, args, reply }) {
    const rawText = (
      msg.message?.conversation ||
      msg.message?.extendedTextMessage?.text ||
      ''
    ).trim();

    const firstWord = rawText.split(/\s+/)[0].replace(/^[^a-zA-Z0-9]+/, '').toLowerCase();
    const type = EXTRA_ROUTES[firstWord] ? firstWord : (args.shift() || '').toLowerCase();

    if (!type || !EXTRA_ROUTES[type]) {
      return reply(theme.box('EXTRAS • ZYNTRA API', [
        'Use direto pelo nome do comando:',
        '',
        Object.keys(EXTRA_ROUTES).join(' • ')
      ]));
    }

    const route = EXTRA_ROUTES[type];
    const query = args.join(' ').trim();

    if (route.param && !route.optional && !query) {
      return reply(theme.error(`Uso: !${type} <valor>`));
    }

    const params = route.param && query ? { [route.param]: query } : {};

    try {
      const res = await client.get(route.path, params);
      const payload = res.data?.data ?? res.data;
      const text = typeof payload === 'string'
        ? payload
        : JSON.stringify(payload, null, 2);

      return reply(theme.box(`ZYNTRA • ${route.title}`, [text.slice(0, 2000)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};