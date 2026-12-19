const fs = require('fs');
const path = require('path');

const commandsMap = new Map();
const aliasesMap = new Map();

function loadCommands(dir = path.join(__dirname, '..', 'commands')) {
  commandsMap.clear();
  aliasesMap.clear();

  const walk = (folder) => {
    for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
      const fullPath = path.join(folder, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.name.endsWith('.js')) {
        delete require.cache[require.resolve(fullPath)];
        const cmd = require(fullPath);
        if (cmd && cmd.name && typeof cmd.execute === 'function') {
          commandsMap.set(cmd.name.toLowerCase(), cmd);
          for (const alias of cmd.aliases || []) {
            aliasesMap.set(alias.toLowerCase(), cmd.name.toLowerCase());
          }
        }
      }
    }
  };

  walk(dir);
  return commandsMap;
}

function resolveCommand(name) {
  const key = (name || '').toLowerCase();
  if (commandsMap.has(key)) return commandsMap.get(key);
  const aliasTarget = aliasesMap.get(key);
  return aliasTarget ? commandsMap.get(aliasTarget) : null;
}

function listCommands() {
  return Array.from(commandsMap.values());
}

module.exports = { loadCommands, resolveCommand, listCommands };