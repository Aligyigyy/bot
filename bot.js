const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
const moment = require('moment'); // لتسهيل التعامل مع الوقت

async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState('auth_info');
    const sock = makeWASocket({ auth: state, printQRInTerminal: true });

    sock.ev.on('creds.update', saveCreds);

    const EXAM_DATE = moment("2026-06-01 08:00:00");
    const GROUP_ID = "123456789@g.us"; // ستحتاج للحصول على ID المجموعة

    setInterval(async () => {
        const now = moment();
        const diff = moment.duration(EXAM_DATE.diff(now));

        if (diff.asSeconds() <= 0) {
            await sock.sendMessage(GROUP_ID, { text: "بدأ الامتحان الجهوي 🎉" });
            return;
        }

        const msg = `
📚 العداد التنازلي للجهوي
📅 الأيام: ${Math.floor(diff.asDays())}
⏰ الساعات: ${diff.hours()}
🕐 الدقائق: ${diff.minutes()}
⌛ الثواني: ${diff.seconds()}
💪 بالتوفيق للجميع (Node Bot)
`;
        await sock.sendMessage(GROUP_ID, { text: msg });
        console.log("تم إرسال العداد");
    }, 60000); // إرسال كل دقيقة
}

startBot();
