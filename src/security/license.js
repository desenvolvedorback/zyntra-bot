const env = require('../config/env');
const logger = require('../utils/logger');
const { validateApiKeyRemote } = require('./validator');

class LicenseManager {
  constructor() {
    this.isAuthorized = false;
    this.lastStatus = 'UNCHECKED';
    this.lastReason = 'Validação ainda não executada.';
    this.lastData = null;
    this.timer = null;
  }

  printDenied(reason) {
    logger.security('ACESSO NEGADO.', 'error');
    logger.security(`Motivo: ${reason}`, 'error');
    logger.security('Consulte os planos: https://zyntra-api-eosin.vercel.app/#planos', 'error');
  }

  async verify() {
    logger.security('Verificando credencial...');
    const result = await validateApiKeyRemote();
    this.isAuthorized = result.valid;
    this.lastStatus = result.status;
    this.lastReason = result.reason;
    this.lastData = result.data || null;

    if (result.valid) {
      logger.security('API Key validada.');
    } else {
      this.printDenied(result.reason);
    }
    return result;
  }

  startPeriodicValidation(intervalMs = env.validationIntervalMs) {
    this.stopPeriodicValidation();
    this.timer = setInterval(async () => {
      await this.verify();
    }, intervalMs);
    if (typeof this.timer.unref === 'function') this.timer.unref();
  }

  stopPeriodicValidation() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
}

module.exports = new LicenseManager();