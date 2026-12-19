const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(process.cwd(), 'storage', 'database.json');

function ensureDb() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({ groups: {}, users: {} }, null, 2), 'utf8');
  }
}

function readDb() {
  ensureDb();
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}

function writeDb(data) {
  ensureDb();
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

function getGroup(groupId) {
  const db = readDb();
  if (!db.groups[groupId]) {
    db.groups[groupId] = { welcome: true, goodbye: true, antispam: true };
    writeDb(db);
  }
  return db.groups[groupId];
}

function updateGroup(groupId, patch) {
  const db = readDb();
  db.groups[groupId] = { ...(db.groups[groupId] || {}), ...patch };
  writeDb(db);
  return db.groups[groupId];
}

module.exports = { readDb, writeDb, getGroup, updateGroup };