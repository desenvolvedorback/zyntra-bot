const { redact } = require('../security/security');

class ZyntraApiError extends Error {
  constructor(message, { status = 0, code = 'API_ERROR', details = null } = {}) {
    super(redact(message));
    this.name = 'ZyntraApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

module.exports = { ZyntraApiError };