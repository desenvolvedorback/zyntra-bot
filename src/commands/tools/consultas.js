const client = require('../../api/client');
const theme = require('../../utils/theme');

const CONSULTA_ROUTES = {
  // Veículos & FIPE
  fipe: { path: '/v1/consultas/fipe', param: 'placa', title: 'FIPE', exemplo: '/fipe ABC1D23' },
  fipepreco: { path: '/v1/consultas/fipe/preco', param: 'codigo', title: 'FIPE PREÇO', exemplo: '/fipepreco 001004-9' },
  fipehist: { path: '/v1/consultas/fipe/historico', param: 'fipe', title: 'FIPE HISTÓRICO', exemplo: '/fipehist 001004-9' },
  fipevar: { path: '/v1/consultas/fipe/variacoes', param: 'fipe', title: 'FIPE VARIAÇÕES', exemplo: '/fipevar 001004-9' },
  anuncios: { path: '/v1/consultas/anuncios', param: 'placa', title: 'ANÚNCIOS', exemplo: '/anuncios ABC1D23' },
  anunciopreco: { path: '/v1/consultas/anuncios/preco', param: 'modelo', title: 'PREÇO MODELO', exemplo: '/anunciopreco Civic' },
  avaliacao: { path: '/v1/consultas/avaliacao', param: 'modelo', title: 'AVALIAÇÃO', exemplo: '/avaliacao Civic' },
  placa2: { path: '/v1/consultas/placa2', param: 'placa', title: 'PLACA V2', exemplo: '/placa2 ABC1D23' },
  placacompleta: { path: '/v1/consultas/placa/completa', param: 'placa', title: 'PLACA COMPLETA', exemplo: '/placacompleta ABC1D23' },
  placacomparar: { path: '/v1/consultas/placa/comparar', param: 'placa', title: 'COMPARAR PLACA', exemplo: '/placacomparar ABC1D23' },
  procedencia: { path: '/v1/consultas/procedencia', param: 'placa', title: 'PROCEDÊNCIA', exemplo: '/procedencia ABC1D23' },
  km: { path: '/v1/consultas/quilometragem', param: 'placa', title: 'QUILOMETRAGEM', exemplo: '/km ABC1D23' },
  recall: { path: '/v1/consultas/recall', param: 'placa', title: 'RECALL', exemplo: '/recall ABC1D23' },
  sinistro: { path: '/v1/consultas/sinistro', param: 'placa', title: 'SINISTRO', exemplo: '/sinistro ABC1D23' },
  veiculoalertas: { path: '/v1/consultas/veiculo/alertas', param: 'placa', title: 'ALERTAS VEÍCULO', exemplo: '/veiculoalertas ABC1D23' },
  vin: { path: '/v1/consultas/vin', param: 'chassi', title: 'CHASSI / VIN', exemplo: '/vin 9BW...' },
  leilao: { path: '/v1/consultas/leilao/busca', param: 'termo', title: 'LEILÃO BUSCA', exemplo: '/leilao Honda' },
  leilaolote: { path: '/v1/consultas/leilao/lote', param: 'url', title: 'LEILÃO LOTE', exemplo: '/leilaolote https://...' },

  // Outras consultas públicas
  cidade: { path: '/v1/consultas/cidade', param: 'codigo', title: 'CIDADE (IBGE)', exemplo: '/cidade 3507506' },
  uf: { path: '/v1/consultas/uf', param: 'uf', title: 'ESTADO (UF)', exemplo: '/uf SP' },
  feriados: { path: '/v1/consultas/feriados', param: 'ano', title: 'FERIADOS', exemplo: '/feriados 2026' },
  isbn: { path: '/v1/consultas/isbn', param: 'isbn', title: 'ISBN LIVRO', exemplo: '/isbn 9788535914849' },
  ncm: { path: '/v1/consultas/ncm', param: 'codigo', title: 'NCM', exemplo: '/ncm 84713012' },
  taxas: { path: '/v1/consultas/taxas', param: null, title: 'TAXAS (SELIC/CDI)', exemplo: '/taxas' },
  corretora: { path: '/v1/consultas/corretora', param: 'cnpj', title: 'CORRETORA', exemplo: '/corretora 00000000000191' },
  cvm: { path: '/v1/consultas/cvm', param: 'cnpj', title: 'CVM', exemplo: '/cvm 00000000000191' },
  educacao: { path: '/v1/consultas/educacao', param: 'escola', title: 'EDUCAÇÃO', exemplo: '/educacao nome' },
  cpf: { path: '/v1/consultas/cpf', param: 'cpf', title: 'CPF', exemplo: '/cpf 00000000000' },
  perfilconsumo: { path: '/v1/consultas/perfil_consumo', param: 'cpf', title: 'PERFIL DE CONSUMO', exemplo: '/perfilconsumo 00000000000' }
};

module.exports = {
  name: 'consulta',
  description: 'Consultas públicas, veiculares, FIPE, feriados, taxas e muito mais',
  category: 'tools',
  aliases: ['consultas', ...Object.keys(CONSULTA_ROUTES)],
  async execute({ msg, args, reply }) {
    const rawText = (
      msg.message?.conversation ||
      msg.message?.extendedTextMessage?.text ||
      ''
    ).trim();

    const firstWord = rawText.split(/\s+/)[0].replace(/^[^a-zA-Z0-9]+/, '').toLowerCase();
    const type = CONSULTA_ROUTES[firstWord] ? firstWord : (args.shift() || '').toLowerCase();

    if (!type || !CONSULTA_ROUTES[type] || type === 'lista') {
      return reply(theme.box('CONSULTAS • ZYNTRA API', [
        'Uso direto: `/<comando> <valor>`',
        'Exemplos: `/fipe ABC1D23` • `/feriados 2026` • `/taxas` • `/uf SP`',
        '',
        Object.keys(CONSULTA_ROUTES).join(' • ')
      ]));
    }

    const route = CONSULTA_ROUTES[type];
    const query = args.join(' ').trim();

    if (route.param && !query) {
      return reply(theme.error(`Uso: \`${route.exemplo}\``));
    }

    const params = route.param ? { [route.param]: query } : {};

    try {
      const res = await client.get(route.path, params);
      const payload = res.data?.data ?? res.data;
      const text = typeof payload === 'string'
        ? payload
        : JSON.stringify(payload, null, 2);

      return reply(theme.box(`CONSULTA • ${route.title}`, [text.slice(0, 2000)]));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};
