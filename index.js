require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const { evaluate } = require('mathjs');

// Tokenni .env fayldan o'qiymiz
const token = process.env.TELEGRAM_TOKEN;

if (!token) {
    console.error("XATO: .env faylida TELEGRAM_TOKEN topilmadi!");
    process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });

console.log("Matematik bot ishga tushdi...");

// Start buyrug'i
bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id, 
        "Salom! Men matematik botman. \nMisolni yuboring (masalan: 2 + 2 * 5 yoki sin(45 deg) ^ 2)");
});

// Xabarlarni qabul qilish
bot.on('message', (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text;

    // Agar buyruq bo'lsa yoki matn bo'lmasa to'xtatish
    if (!text || text.startsWith('/')) return;

    try {
        // mathjs yordamida hisoblash
        const result = evaluate(text);
        
        bot.sendMessage(chatId, `🔢 Natija: *${result}*`, { parse_mode: 'Markdown' });
    } catch (error) {
        bot.sendMessage(chatId, "❌ Xato! Iltimos, matematik ifodani to'g'ri yozing.\nMisol: (5 + 5) / 2");
    }
});