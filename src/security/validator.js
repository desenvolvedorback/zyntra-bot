const axios = require('axios');
const env = require('../config/env');
const { redact } = require('./security');

async function validateApiKeyRemote({ apiUrl = env.apiUrl, apiKey = env.apiKey, timeout = 10000 } = {}) {
  if (!apiKey) {
    return { valid: false, status: 'MISSING', code: 0, reason: 'ZYNTRA_API_KEY não configurada no .env.' };
  }

  try {
    const response = await axios.post(
      `${apiUrl}/status`,
      {},
      {
        headers: {
          'x-api-key': apiKey,
          'Content-Type': 'application/json'
        },
        timeout,
        validateStatus: () => true
      }
    );

    const { status, data } = response;

    if (status === 200 && data && typeof data === 'object') {
      const explicitInvalid = data.valid === false || data.active === false || data.status === 'invalid' || data.status === 'inactive';
      if (explicitInvalid) {
        return { valid: false, status: 'INACTIVE', code: 403, reason: 'Credencial inativa, expirada ou revogada.', data };
      }
      return { valid: true, status: 'ACTIVE', code: 200, reason: 'Credencial validada e ativa.', data };
    }

    if (status === 401) {
      return { valid: false, status: 'INVALID', code: 401, reason: 'Chave inválida (401).' };
    }
    if (status === 403) {
      return { valid: false, status: 'EXPIRED_OR_REVOKED', code: 403, reason: 'Chave expirada, revogada ou inativa (403).' };
    }
    if (status === 429) {
      return { valid: false, status: 'RATE_LIMIT', code: 429, reason: 'Limite de requisições excedido (429).' };
    }

    return { valid: false, status: 'UNEXPECTED', code: status, reason: `Resposta inesperada da API (HTTP ${status}).` };
  } catch (err) {
    return {
      valid: false,
      status: 'CONNECTION_ERROR',
      code: 0,
      reason: `Erro de conexão com a Zyntra API: ${redact(err.message)}`
    };
  }
}

module.exports = { validateApiKeyRemote };