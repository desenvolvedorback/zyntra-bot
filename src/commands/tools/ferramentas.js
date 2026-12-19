const client = require('../../api/client');
const theme = require('../../utils/theme');

const TOOL_ROUTES = {
  // Criptografia & Codificação
  aes: { path: '/v1/tools/aes', param: 'texto', title: 'AES', exemplo: '/aes Olá mundo' },
  base32: { path: '/v1/tools/base32', param: 'texto', title: 'BASE32', exemplo: '/base32 Olá' },
  base64: { path: '/v1/tools/base64', param: 'texto', title: 'BASE64', exemplo: '/base64 Olá' },
  cesar: { path: '/v1/tools/cifra-cesar', param: 'texto', title: 'CIFRA DE CÉSAR', exemplo: '/cesar Olá' },
  encoder: { path: '/v1/tools/encoder', param: 'texto', title: 'ENCODER', exemplo: '/encoder Olá' },
  hash: { path: '/v1/tools/hash', param: 'texto', title: 'HASH', exemplo: '/hash Olá' },
  jwt: { path: '/v1/tools/jwt-decode', param: 'token', title: 'JWT DECODE', exemplo: '/jwt eyJ...' },

  // Validadores & Geradores
  gerarcnpj: { path: '/v1/tools/cnpj-gerar', param: 'qtd', title: 'GERAR CNPJ', exemplo: '/gerarcnpj 3', optional: true },
  gerarcpf: { path: '/v1/tools/cpf-gerar', param: 'qtd', title: 'GERAR CPF', exemplo: '/gerarcpf 3', optional: true },
  validacartao: { path: '/v1/tools/valida-cartao', param: 'numero', title: 'VALIDAR CARTÃO', exemplo: '/validacartao 4111...' },
  validacnpj: { path: '/v1/tools/valida-cnpj', param: 'cnpj', title: 'VALIDAR CNPJ', exemplo: '/validacnpj 00000000000191' },
  validacpf: { path: '/v1/tools/valida-cpf', param: 'cpf', title: 'VALIDAR CPF', exemplo: '/validacpf 00000000000' },
  pixdecode: { path: '/v1/tools/pix-decode', param: 'brcode', title: 'PIX DECODE', exemplo: '/pixdecode 000201...' },
  checkban: { path: '/v1/tools/check-ban', param: 'numero', title: 'CHECK BAN', exemplo: '/checkban 5511999999999' },
  gradient: { path: '/v1/tools/gradient', param: null, title: 'GRADIENT', exemplo: '/gradient #ff0000 #0000ff 6' },

  // Rede & Dev
  cidr: { path: '/v1/tools/cidr', param: 'cidr', title: 'CIDR', exemplo: '/cidr 192.168.0.0/24' },
  httpstatus: { path: '/v1/tools/http-status', param: 'codigo', title: 'HTTP STATUS', exemplo: '/httpstatus 404' },
  toolsstatus: { path: '/v1/tools/status', param: null, title: 'TOOLS STATUS', exemplo: '/toolsstatus' }
};

module.exports = {
  name: 'tool',
  description: 'Ferramentas de texto, criptografia, validadores, geradores e rede da Zyntra API',
  category: 'tools',
  aliases: ['ferramentas', ...Object.keys(TOOL_ROUTES)],
  async execute({ msg, args, reply }) {
    const rawText = (
      msg.message?.conversation ||
      msg.message?.extendedTextMessage?.text ||
      ''
    ).trim();

    const firstWord = rawText.split(/\s+/)[0].replace(/^[^a-zA-Z0-9]+/, '').toLowerCase();
    const type = TOOL_ROUTES[firstWord] ? firstWord : (args.shift() || '').toLowerCase();

    if (!type || !TOOL_ROUTES[type] || type === 'lista') {
      return reply(theme.box('FERRAMENTAS • ZYNTRA API', [
        'Uso direto: `/<comando> <valor>`',
        'Exemplos: `/base64 Zyntra` • `/hash teste` • `/gerarcpf 2` • `/httpstatus 404`',
        '',
        Object.keys(TOOL_ROUTES).join(' • ')
      ]));
    }

    const route = TOOL_ROUTES[type];
    const query = args.join(' ').trim();

    let params = {};
    if (type === 'gradient') {
      const [cor1, cor2, len] = args;
      if (!cor1 || !cor2) {
        return reply(theme.error(`Uso: \`${route.exemplo}\``));
      }
      params = { cor1, cor2 };
      if (len) params.len = Number(len) || 6;
    } else if (route.param) {
      if (!query && !route.optional) {
        return reply(theme.error(`Uso: \`${route.exemplo}\``));
      }
      if (query) params[route.param] = query;
    }

    try {
      const res = await client.get(route.path, params);
      const payload = res.data?.data ?? res.data;
      const text = typeof payload === 'string'
        ? payload
        : JSON.stringify(payload, null, 2);

      return reply(theme.box(`TOOL • ${route.title}`, [text.slice(0, 2000)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};
