const { redact } = require('../security/security');

function log(scope, message, level = 'log') {
  const safe = redact(typeof message === 'string' ? message : JSON.stringify(message));
  const fn = level === 'error' ? console.error : level === 'warn' ? console.warn : console.log;
  fn(`[${scope}] ${safe}`);
}

module.exports = {
  security: (msg, level = 'log') => log('ZYNTRA SECURITY', msg, level),
  bot: (msg, level = 'log') => log('ZYNTRA BOT', msg, level),
  api: (msg, level = 'log') => log('ZYNTRA API', msg, level),
  error: (scope, err) => log(scope, err?.message || String(err), 'error')
};