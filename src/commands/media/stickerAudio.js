const { downloadMediaMessage } = require('@whiskeysockets/baileys');
const pino = require('pino');
const theme = require('../../utils/theme');

module.exports = {
  name: 'stickeraudio',
  description: 'Reenvia figurinha + áudio respondido usando função nativa do bot',
  category: 'media',
  aliases: ['figaudio', 'fa'],
  async execute({ sock, msg, from, reply }) {
    try {
      const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
      const targetMsg = quoted
        ? { key: { remoteJid: from, id: msg.message.extendedTextMessage.contextInfo.stanzaId }, message: quoted }
        : msg;

      const hasImage = !!(targetMsg.message?.imageMessage);
      const hasSticker = !!(targetMsg.message?.stickerMessage);
      const hasAudio = !!(targetMsg.message?.audioMessage);

      if (!hasImage && !hasSticker && !hasAudio) {
        return reply(theme.error('Responda a uma *imagem*, *figurinha* ou *áudio* para usar este comando.'));
      }

      const buffer = await downloadMediaMessage(
        targetMsg,
        'buffer',
        {},
        { logger: pino({ level: 'silent' }), reuploadRequest: sock.updateMediaMessage }
      );

      if (hasAudio) {
        await sock.sendMessage(from, { audio: buffer, mimetype: 'audio/mpeg', ptt: true }, { quoted: msg });
        return reply(theme.ok('Áudio enviado em formato de voz!'));
      }

      // Imagem ou figurinha -> envia como figurinha nativa
      await sock.sendMessage(from, { sticker: buffer }, { quoted: msg });
    } catch (err) {
      return reply(theme.error(`Erro ao processar mídia: ${err.message}`));
    }
  }
};