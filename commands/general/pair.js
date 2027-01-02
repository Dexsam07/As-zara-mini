const axios = require('axios');

// P0 misuse rok: per-sender cooldown, taaki koi dusron ke number par
// baar-baar pairing code request karke spam/rate-limit na kar sake.
const pairCooldown = new Map();
const PAIR_COOLDOWN_MS = 60 * 1000;

module.exports = {
  command: 'pair',
  aliases: ['paircode', 'session', 'getsession', 'sessionid'],
  category: 'general',
  description: 'Get session id for AS-ZARA-MINI',
  usage: '.pair 91305395XXXX',
  
  async handler(sock, message, args, context = {}) {
    const { chatId } = context;
    // Pairing code private hai — group/channel me kabhi nahi, sirf DM me.
    if (!chatId || chatId.endsWith('@g.us') || chatId.endsWith('@newsletter') || chatId.endsWith('@broadcast')) {
      return await sock.sendMessage(chatId, {
        text: '🔒 *Pairing code sirf private chat (DM) me milega.* Bot ko DM me `.pair <number>` bhejo, group me code leak ho sakta hai.'
      }, { quoted: message });
    }
    const senderKey = String(context.senderId || message.key.participant || chatId);
    const lastPairAt = pairCooldown.get(senderKey) || 0;
    if (Date.now() - lastPairAt < PAIR_COOLDOWN_MS) {
      const waitSec = Math.ceil((PAIR_COOLDOWN_MS - (Date.now() - lastPairAt)) / 1000);
      return await sock.sendMessage(chatId, {
        text: `⏳ Thoda ruko — agla pairing code ${waitSec} second baad maang sakte ho.`
      }, { quoted: message });
    }

    const forwardInfo = {
      forwardingScore: 1,
      isForwarded: true,
      forwardedNewsletterMessageInfo: {
        newsletterJid: '120363406449026172@newsletter',
        newsletterName: 'DEX SHYAM TECH',
        serverMessageId: -1
      }
    };

    let query = args.join('').trim();
    if (!query) {
      return await sock.sendMessage(chatId, {
        text: "❌ *Missing Number*\nExample: .pair 91305395XXXX",
        contextInfo: forwardInfo
      }, { quoted: message });
    }

    const number = query.replace(/[^0-9]/g, '');

    if (number.length < 10 || number.length > 15) {
      return await sock.sendMessage(chatId, {
        text: "❌ *Invalid Format*\nPlease provide the number with country code but without + or spaces.",
        contextInfo: forwardInfo
      }, { quoted: message });
    }

    pairCooldown.set(senderKey, Date.now());
    await sock.sendMessage(chatId, {
      text: "⚡ *Requesting code from server...*",
      contextInfo: forwardInfo
    }, { quoted: message });

    try {
      const endpoints = [
        `https://dex-sessions.zone.id/code?number=${encodeURIComponent(number)}`,
        `https://as-dex-zara.zone.id/pair?number=${encodeURIComponent(number)}`
      ];
      let response;
      let lastError;
      for (const endpoint of endpoints) {
        try {
          response = await axios.get(endpoint, { timeout: 60000 });
          if (response.data && response.data.code) break;
        } catch (endpointError) {
          lastError = endpointError;
        }
      }
      if (!response) throw lastError || new Error('Pairing services unavailable');

      if (response.data && response.data.code) {
        const pairingCode = response.data.code;

        if (pairingCode.includes("Unavailable") || pairingCode.includes("Error")) {
          throw new Error("Server is busy");
        }

        const successText = `✅ *AS-ZARA-MINI PAIRING CODE*\n\n` +
                            `Code: *${pairingCode}*\n\n` +
                            `*How to use:*\n` +
                            `1. Open WhatsApp Settings\n` +
                            `2. Tap 'Linked Devices'\n` +
                            `3. Tap 'Link a Device'\n` +
                            `4. Select 'Link with phone number instead'\n` +
                            `5. Enter the code above.`;

        await sock.sendMessage(chatId, {
          text: successText,
          contextInfo: forwardInfo
        }, { quoted: message });

      } else {
        throw new Error("Invalid response format");
      }

    } catch (error) {
      console.error('Pairing Plugin Error:', error.message);
      
      let errorMsg = "❌ *Pairing Failed*\nReason: ";
      if (error.code === 'ECONNABORTED') {
        errorMsg += "Server timeout. Please try again in 1 minute.";
      } else if (error.response?.status === 400) {
        errorMsg += "Invalid phone number format.";
      } else {
        errorMsg += "The server is currently offline or busy. Try again later.";
      }

      await sock.sendMessage(chatId, {
        text: errorMsg,
        contextInfo: forwardInfo
      }, { quoted: message });
    }
  }
};
