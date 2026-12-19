require('dotenv').config();
const fs = require('fs');
const path = require('path');

const CONFIG_PATH = path.join(__dirname, 'config.json');

function loadConfig() {
  try {
    const raw = fs.readFileSync(CONFIG_PATH, 'utf8');
    return JSON.parse(raw);
  } catch {
    return {
      prefix: null,
      prefixOverridden: false,
      prefixEnabled: true,
      botName: 'ZYNTRA BOT',
      ownerNumber: '',
      antiSpam: true,
      spamLimit: 5,
      spamWindowMs: 7000,
      welcomeEnabled: true,
      goodbyeEnabled: true,
      maxMediaBytes: 16777216
    };
  }
}

function saveConfig(newConfig) {
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(newConfig, null, 2), 'utf8');
  return newConfig;
}

const env = {
  get apiUrl() {
    return (process.env.ZYNTRA_API_URL || 'https://zyntra-api-eosin.vercel.app').replace(/\/+$/, '');
  },
  get apiKey() {
    return (process.env.ZYNTRA_API_KEY || '').trim();
  },
  get prefix() {
    const cfg = loadConfig();
    if (process.env.PREFIX !== undefined && process.env.PREFIX !== '' && !cfg.prefixOverridden) {
      return process.env.PREFIX;
    }
    return cfg.prefix !== null && cfg.prefix !== undefined ? cfg.prefix : (process.env.PREFIX || '/');
  },
  get ownerNumbers() {
    const cfg = loadConfig();
    const raw = [
      process.env.OWNER_NUMBER || '',
      process.env.OWNER_LID || '',
      cfg.ownerNumber || ''
    ].join(',');

    const nums = raw
      .split(/[,;\s]+/)
      .map((n) => n.replace(/\D/g, ''))
      .filter(Boolean);

    const expanded = new Set();
    for (const n of nums) {
      expanded.add(n);
      // Variação com/sem 9º dígito para números do Brasil (55)
      if (n.startsWith('55') && n.length === 13) {
        expanded.add(n.slice(0, 4) + n.slice(5));
      } else if (n.startsWith('55') && n.length === 12) {
        expanded.add(n.slice(0, 4) + '9' + n.slice(4));
      }
    }
    return Array.from(expanded);
  },
  get botName() {
    const cfg = loadConfig();
    return cfg.botName || process.env.BOT_NAME || 'ZYNTRA BOT';
  },
  get botImage() {
    return (process.env.BOT_IMAGEM || '').trim();
  },
  get validationIntervalMs() {
    const minutes = Number(process.env.VALIDATION_INTERVAL_MINUTES || 10);
    return Math.max(1, Number.isFinite(minutes) ? minutes : 10) * 60 * 1000;
  },
  loadConfig,
  saveConfig,
  CONFIG_PATH
};

module.exports = env;