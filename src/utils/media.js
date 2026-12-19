const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const axios = require('axios');
const env = require('../config/env');

const TMP_DIR = path.join(process.cwd(), 'storage', 'tmp');

function ensureTmpDir() {
  if (!fs.existsSync(TMP_DIR)) fs.mkdirSync(TMP_DIR, { recursive: true });
}

function getTmpPath(ext = '.bin') {
  ensureTmpDir();
  return path.join(TMP_DIR, `${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`);
}

function safeUnlink(filePath) {
  try {
    if (filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath);
  } catch {}
}

async function fetchMediaBuffer(url, maxBytes) {
  const cfg = env.loadConfig();
  const limit = maxBytes || cfg.maxMediaBytes || 16777216;
  const headers = {};

  if (url.startsWith(env.apiUrl) && env.apiKey) {
    headers['x-api-key'] = env.apiKey;
  }

  const res = await axios.get(url, {
    headers,
    responseType: 'arraybuffer',
    timeout: 60000,
    maxContentLength: limit
  });

  return {
    buffer: Buffer.from(res.data),
    contentType: res.headers['content-type'] || 'application/octet-stream'
  };
}

async function resolveMediaBuffer(data, headers = {}) {
  // 1. Buffer ou ArrayBuffer binário (ou JSON dentro de arraybuffer)
  if (Buffer.isBuffer(data) || data instanceof ArrayBuffer) {
    const buf = Buffer.from(data);
    const contentType = String(headers['content-type'] || '');
    if (contentType.includes('application/json') || buf.slice(0, 1).toString() === '{') {
      try {
        const parsed = JSON.parse(buf.toString('utf8'));
        return resolveMediaBuffer(parsed, headers);
      } catch {}
    }
    return { buffer: buf, contentType: contentType || 'application/octet-stream' };
  }

  // 2. Resposta JSON (prioriza base64 para não fazer download extra)
  if (data && typeof data === 'object') {
    const b64 =
      data.image_base64 || data.imageBase64 || data.base64 ||
      data.data?.image_base64 || data.data?.imageBase64 || data.data?.base64 ||
      data.result?.base64 || data.result?.image_base64;

    if (typeof b64 === 'string' && b64.length > 0) {
      const mimeMatch = b64.match(/^data:([^;]+);base64,/);
      const mime = mimeMatch ? mimeMatch[1] : (data.data?.mime_type || data.mime_type || 'image/png');
      const clean = b64.replace(/^data:[^;]+;base64,/, '');
      return { buffer: Buffer.from(clean, 'base64'), contentType: mime };
    }

    const url =
      data.image_url || data.sticker_url || data.url || data.link ||
      data.download || data.download_url || data.downloadUrl ||
      data.image || data.imagem || data.audio || data.video || data.media ||
      data.data?.image_url || data.data?.sticker_url || data.data?.url ||
      data.data?.download_url || data.data?.download || data.data?.imagem ||
      data.data?.resultado?.download_url || data.data?.resultado?.audio ||
      data.result?.url || data.result?.download || data.result?.link;

    if (typeof url === 'string' && /^https?:\/\//.test(url)) {
      return fetchMediaBuffer(url);
    }
  }

  // 3. String URL direta
  if (typeof data === 'string' && /^https?:\/\//.test(data.trim())) {
    return fetchMediaBuffer(data.trim());
  }

  throw new Error('A API não retornou uma mídia válida (URL ou binário).');
}

module.exports = {
  TMP_DIR,
  getTmpPath,
  safeUnlink,
  fetchMediaBuffer,
  resolveMediaBuffer
};