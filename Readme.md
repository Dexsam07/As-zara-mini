<div align="center">

# 👑 AS-ZARA-MINI

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=22&duration=3000&pause=1000&color=00C853&center=true&vCenter=true&width=600&lines=AS-ZARA-MINI+WhatsApp+MD+Bot;122+Command+Modules;Powered+by+DEX+SHYAM+TECH" alt="AS-ZARA-MINI" />

<img src="utils/bot_image.jpg" alt="AS-ZARA-MINI" width="260" />

<br/>

![Version](https://img.shields.io/badge/Version-1.0.0-00C853?style=for-the-badge)
![Commands](https://img.shields.io/badge/Commands-122-1E88E5?style=for-the-badge)
![Node](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Baileys](https://img.shields.io/badge/Baileys-WhatsApp%20MD-00bcd4?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

**A fast, lightweight WhatsApp MD bot by DEX SHYAM TECH — modular commands, easy customization, owner utilities.**

</div>

---

## ✨ Features

- **122 command modules** — admin, AI, anime, fun, general, media, owner, textmaker & utility categories (full list in [`ALL_COMMANDS.md`](ALL_COMMANDS.md))
- **Modular command system** — every command lives in its own file under `commands/`
- **Easy customization** — bot name, prefix, image and behaviour from `config.js`
- **Group protection** — antilink, antitag, antiviewonce, antibot, anticall, welcome/goodbye and more
- **Owner utilities** — restart, update, broadcast and owner-only tools
- **Session friendly** — run with a `DEX~` session ID or scan a QR code

## 🚀 Quick Start

### 1. Fork this repository

<a href="https://github.com/Dexsam07/As-zara-mini/fork"><img src="https://img.shields.io/badge/Fork%20Repository-GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="Fork on GitHub" /></a>

### 2. Get your session ID

Open the pairing site, choose **Pair Code** or **QR Code**, and copy the generated session ID (it starts with `DEX~`):

<a href="https://dex-shyam.up.railway.app/session"><img src="https://img.shields.io/badge/Get%20Session%20ID-Pair%20Code-00C853?style=for-the-badge" alt="Get Session ID" /></a>

### 3. Deploy / Run

**Local / VPS / Panel:**

```bash
git clone https://github.com/Dexsam07/As-zara-mini.git
cd As-zara-mini
npm install
npm start
```

If `SESSION_ID` is empty, a QR code appears in the terminal — scan it from WhatsApp → **Linked Devices**. If a session ID is set, the bot logs in with it directly.

## ⚙️ Environment Variables

| Variable | Required | Description |
|---|---|---|
| `SESSION_ID` | Recommended | Your `DEX~...` session ID from the pairing site. Leave empty to scan a QR code. |
| `PAIRING_NUMBER` | Optional | Your WhatsApp number with country code (digits only), used for pair-code login when no session ID is set. |
| `AUTOREACT_TARGET` | Optional | One number (digits with country code) for targeted auto-react. |

Owner number, bot name, prefix and feature switches are set in [`config.js`](config.js).

## 📱 Community & Contact

<div align="center">

<a href="https://whatsapp.com/channel/0029VbBgXTsKwqSKZKy38w2o"><img src="https://img.shields.io/badge/Join-WhatsApp%20Channel-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp Channel" /></a>
<a href="https://t.me/Dexsam007"><img src="https://img.shields.io/badge/Join-Telegram-0088cc?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram" /></a>
<a href="https://wa.me/639542842622"><img src="https://img.shields.io/badge/Contact-%2B63%20954%20284%202622-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="Contact" /></a>

</div>

## ⚠️ Disclaimer

- This bot is made **for educational purposes only** and is **not** an official WhatsApp product.
- Using third-party bots may violate WhatsApp's Terms of Service and can lead to your account being banned. **Use at your own risk.**
- Do not use this bot for spam, bulk messaging, harassment or any illegal activity.

## 📄 License

MIT License — keep the original license and copyright notices, and credit the original author.

---

<div align="center">

**© 2026 DEX SHYAM TECH** · Developed by **Dex Shyam Chaudhari**

</div>
