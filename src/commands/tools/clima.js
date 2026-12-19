const client = require('../../api/client');
const theme = require('../../utils/theme');

module.exports = {
  name: 'clima',
  description: 'Consulta o clima atual de uma cidade',
  category: 'tools',
  aliases: ['tempo'],
  async execute({ query, reply }) {
    if (!query) return reply(theme.error('Uso: /clima Botucatu'));
    try {
      const res = await client.get('/v1/weather/current', { q: query });
      const data = res.data?.data;

      if (!data?.location || !data?.current) {
        return reply(theme.error('Não foi possível obter os dados de clima para essa cidade.'));
      }

      const loc = data.location;
      const cur = data.current;
      const wind = cur.wind || {};
      const astro = data.astronomy || {};

      const lines = [
        `📍 *Local:* ${loc.city}${loc.state ? ` - ${loc.state}` : ''}${loc.country ? ` (${loc.country})` : ''}`,
        `🌤 *Condição:* ${cur.condition || 'N/A'}`,
        `🌡 *Temperatura:* ${cur.temperature ?? 'N/A'}°C (Sensação: ${cur.feels_like ?? 'N/A'}°C)`,
        `💧 *Umidade:* ${cur.humidity ?? 'N/A'}%`,
        `☁️ *Nuvens:* ${cur.cloud_cover ?? 'N/A'}%`,
        `🌧 *Precipitação:* ${cur.precipitation ?? 0} mm`,
        `💨 *Vento:* ${wind.speed ?? 'N/A'} km/h (Rajadas: ${wind.gusts ?? 'N/A'} km/h)`,
        `📊 *Pressão:* ${cur.pressure ?? 'N/A'} hPa`,
        `👁 *Visibilidade:* ${cur.visibility != null ? `${(cur.visibility / 1000).toFixed(1)} km` : 'N/A'}`,
        `☀️ *Índice UV:* ${cur.uv_index ?? 'N/A'}`,
        `🕒 *Período:* ${cur.is_day ? 'Dia' : 'Noite'}`
      ];

      if (astro.sunrise) lines.push(`🌅 *Nascer do sol:* ${astro.sunrise}`);
      if (astro.sunset) lines.push(`🌇 *Pôr do sol:* ${astro.sunset}`);

      return reply(theme.box(`CLIMA • ${String(loc.city || query).toUpperCase()}`, lines));
    } catch (err) {
      return reply(theme.error(err.message));
    }
  }
};