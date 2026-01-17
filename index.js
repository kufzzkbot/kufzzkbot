const { WAConnection, MessageType } = require('@adiwajshing/baileys');
const fs = require('fs');

async function startBot() {
    const conn = new WAConnection();

    conn.on('qr', qr => {
        console.log('Escaneie este QR code com seu WhatsApp:');
    });

    conn.on('open', () => {
        console.log('✅ Bot conectado com sucesso!');
        const authInfo = conn.base64EncodedAuthInfo();
        fs.writeFileSync('./auth_info.json', JSON.stringify(authInfo, null, 2));
    });

    conn.on('chat-update', async chat => {
        if (!chat.hasNewMessage) return;
        const msg = chat.messages.all()[0];
        if (!msg.message) return;

        const texto = msg.message.conversation ? msg.message.conversation.toLowerCase() : '';

        if (texto === 'oi') {
            await conn.sendMessage(msg.key.remoteJid, 'Olá! 👋 Sou um bot do WhatsApp.', MessageType.text);
        } else if (texto.includes('horário')) {
            await conn.sendMessage(msg.key.remoteJid, 'Nosso horário de atendimento é das 8h às 18h 🕗', MessageType.text);
        }
    });

    try {
        conn.loadAuthInfo('./auth_info.json');
    } catch (e) {
        console.log('Nenhum login salvo, será necessário escanear o QR code.');
    }

    await conn.connect();
}

startBot();
