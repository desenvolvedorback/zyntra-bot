const client = require('../../api/client');
const theme = require('../../utils/theme');
const { resolveMediaBuffer } = require('../../utils/media');

const STICKER_CATEGORIES = [
  'aleatoria',
  'emoji',
  'engracada',
  'esporte',
  'gato',
  'jogo',
  'meme',
  'random',
  'reacao',
  'romantico'
];

module.exports = {
  name: 'fig',
  description: 'Envia figurinhas por categoria ou busca por termo na Zyntra API',
  category: 'media',
  aliases: ['figurinhas', 'figstatus', ...STICKER_CATEGORIES],
  async execute({ sock, msg, from, args, reply }) {
    const rawText = (
      msg.message?.conversation ||
      msg.message?.extendedTextMessage?.text ||
      ''
    ).trim();

    const firstWord = rawText.split(/\s+/)[0].replace(/^[^a-zA-Z0-9]+/, '').toLowerCase();

    if (firstWord === 'figstatus') {
      try {
        const res = await client.get('/v1/figurinhas/status');
        return reply(theme.box('FIGURINHAS • STATUS', [
          JSON.stringify(res.data?.data || res.data, null, 2).slice(0, 1200)
        ]));
      } catch (err) {
        return reply(theme.error(err.message));
      }
    }

    let endpoint = '';
    let params = {};
    let label = '';

    if (STICKER_CATEGORIES.includes(firstWord)) {
      endpoint = `/v1/figurinhas/${firstWord}`;
      label = firstWord;
      const qtd = Number(args[0]);
      if (Number.isFinite(qtd) && qtd >= 1) {
        params.qtd = Math.min(5, qtd);
      }
    } else {
      const sub = (args.shift() || '').toLowerCase();
      if (!sub || sub === 'lista') {
        return reply(theme.box('FIGURINHAS • CATEGORIAS', [
          'Uso direto: `/anime`, `/meme`, `/gato`, `/futebol`, etc.',
          'Busca por termo: `/fig <termo>` (ex: `/fig neymar`)',
          'Quantidade: `/meme 3` (máximo 5)',
          '',
          STICKER_CATEGORIES.map((c) => `• ${c}`).join('\n┃ '),
          '• figstatus'
        ]));
      }

      if (STICKER_CATEGORIES.includes(sub)) {
        endpoint = `/v1/figurinhas/${sub}`;
        label = sub;
        const qtd = Number(args[0]);
        if (Number.isFinite(qtd) && qtd >= 1) {
          params.qtd = Math.min(5, qtd);
        }
      } else {
        const termo = [sub, ...args].join(' ').trim();
        endpoint = `/v1/figurinhas/${encodeURIComponent(termo)}`;
        params.termo = termo;
        label = termo;
      }
    }

    try {
      const res = await client.get(endpoint, params, { responseType: 'arraybuffer' });
      const buf = Buffer.from(res.data);
      const contentType = String(res.headers['content-type'] || '');

      // Se a API retornar JSON com lista de URLs (quando qtd > 1 ou busca por termo)
      if (contentType.includes('application/json') || buf.slice(0, 1).toString() === '{') {
        const json = JSON.parse(buf.toString('utf8'));
        const list =
          json.data?.stickers ||
          json.data?.figurinhas ||
          json.data?.results ||
          json.stickers ||
          json.figurinhas ||
          json.results ||
          [];

        if (Array.isArray(list) && list.length > 0) {
          const toSend = list.slice(0, 5);
          for (const item of toSend) {
            const url = typeof item === 'string' ? item : (item.url || item.sticker_url || item.imagem || item.image);
            if (!url) continue;
            const media = await resolveMediaBuffer(url, {});
            await sock.sendMessage(from, { sticker: media.buffer }, { quoted: msg });
          }
          return;
        }

        const media = await resolveMediaBuffer(json, res.headers);
        await sock.sendMessage(from, { sticker: media.buffer }, { quoted: msg });
        return;
      }

      // Binário direto (WebP / imagem)
      await sock.sendMessage(from, { sticker: buf }, { quoted: msg });
    } catch (err) {
      return reply(theme.error(`Erro ao buscar figurinha (${label}): ${err.message}`));
    }
  }
};
