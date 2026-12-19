const path = require('path');
const fs = require('fs');
const { useMultiFileAuthState } = require('@whiskeysockets/baileys');

const SESSION_DIR = path.join(process.cwd(), 'storage', 'sessions');

async function getSessionState() {
  if (!fs.existsSync(SESSION_DIR)) fs.mkdirSync(SESSION_DIR, { recursive: true });
  return useMultiFileAuthState(SESSION_DIR);
}

module.exports = { getSessionState, SESSION_DIR };