const env = require('../config/env');

const theme = {
  header(title) {
    return [
      `┏━━━「 ⚡ *${env.botName}* 」━━━`,
      `┃ ▸ *${title.toUpperCase()}*`,
      `┗━━━━━━━━━━━━━━━━━━━━━`
    ].join('\n');
  },
  box(title, lines = []) {
    return [
      `┏━━━「 🔹 *${title}* 」━━━`,
      ...lines.map((l) => `┃ ${l}`),
      `┗━━━━━━━━━━━━━━━━━━━━━`
    ].join('\n');
  },
  error(msg) {
    return `┏━━「 ✖ *ZYNTRA SYSTEM* 」━━\n┃ ${msg}\n┗━━━━━━━━━━━━━━━━━━━━`;
  },
  ok(msg) {
    return `┏━━「 ✔ *ZYNTRA SYSTEM* 」━━\n┃ ${msg}\n┗━━━━━━━━━━━━━━━━━━━━`;
  },
  footer: '_Powered by ZYNTRA API • zyntra-api-eosin.vercel.app_'
};

module.exports = theme;