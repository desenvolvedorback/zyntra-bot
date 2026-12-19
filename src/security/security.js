function redact(input) {
  if (!input) return '';
  let text = String(input);
  const key = (process.env.ZYNTRA_API_KEY || '').trim();
  if (key && key.length >= 6) {
    text = text.split(key).join('[REDACTED_KEY]');
  }
  text = text.replace(/zyn_[a-zA-Z0-9_-]+/g, '[REDACTED_KEY]');
  text = text.replace(/(x-api-key['"]?\s*[:=]\s*['"]?)[^'"\s,}]+/gi, '$1[REDACTED]');
  text = text.replace(/(Bearer\s+)[a-zA-Z0-9._-]+/gi, '$1[REDACTED]');
  return text;
}

module.exports = { redact };