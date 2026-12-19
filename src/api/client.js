const axios = require('axios');
const env = require('../config/env');
const license = require('../security/license');
const logger = require('../utils/logger');
const { redact } = require('../security/security');
const { ZyntraApiError } = require('./errors');

class ZyntraClient {
  constructor() {
    this.inFlight = new Map();
    this.activeRequests = 0;
    this.maxConcurrent = 8;
  }

  buildHeaders(extra = {}) {
    const headers = { ...extra };
    if (env.apiKey) headers['x-api-key'] = env.apiKey;
    return headers;
  }

  async waitSlot() {
    while (this.activeRequests >= this.maxConcurrent) {
      await new Promise((r) => setTimeout(r, 100));
    }
  }

  async request({ method = 'GET', path, params, data, responseType = 'json', timeout = 25000, dedupe = true }) {
    const key = `${method}:${path}:${JSON.stringify(params || {})}`;
    if (dedupe && method === 'GET' && this.inFlight.has(key)) {
      return this.inFlight.get(key);
    }

    const exec = (async () => {
      await this.waitSlot();
      this.activeRequests += 1;
      try {
        const res = await axios({
          method,
          url: `${env.apiUrl}${path}`,
          params,
          data,
          headers: this.buildHeaders(),
          responseType,
          timeout,
          validateStatus: () => true
        });

        if (res.status === 401 || res.status === 403) {
          license.isAuthorized = false;
          license.lastStatus = res.status === 401 ? 'INVALID' : 'EXPIRED_OR_REVOKED';
          license.lastReason = `API retornou HTTP ${res.status}.`;
          throw new ZyntraApiError('Acesso negado pela Zyntra API. Verifique sua API Key.', {
            status: res.status,
            code: 'AUTH_ERROR'
          });
        }

        if (res.status === 429) {
          throw new ZyntraApiError('Limite de requisições excedido (429). Aguarde alguns instantes.', {
            status: 429,
            code: 'RATE_LIMIT'
          });
        }

        if (res.status >= 400) {
          throw new ZyntraApiError(`Erro na Zyntra API (HTTP ${res.status}).`, {
            status: res.status,
            code: 'HTTP_ERROR',
            details: responseType === 'json' ? res.data : undefined
          });
        }

        return { ok: true, status: res.status, data: res.data, headers: res.headers };
      } catch (err) {
        if (err instanceof ZyntraApiError) throw err;
        logger.error('ZYNTRA API', redact(err.message));
        throw new ZyntraApiError('Falha de comunicação com a Zyntra API.', { code: 'NETWORK_ERROR' });
      } finally {
        this.activeRequests -= 1;
        this.inFlight.delete(key);
      }
    })();

    if (dedupe && method === 'GET') this.inFlight.set(key, exec);
    return exec;
  }

  get(path, params, opts = {}) {
    return this.request({ method: 'GET', path, params, ...opts });
  }

  post(path, data, opts = {}) {
    return this.request({ method: 'POST', path, data, ...opts });
  }
}

module.exports = new ZyntraClient();