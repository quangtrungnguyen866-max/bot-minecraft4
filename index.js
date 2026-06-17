const mineflayer = require('mineflayer');

const servers = [
    { host: '163.5.201.2', port: 12253, username: 'Bot_Hihic', version: '1.21.1' }, // 1.21.11 dùng protocol 1.21.1
    { host: '163.5.201.8', port: 12243, username: 'Bot_Uuiu', version: '1.21.1' },   // 1.21.11 dùng protocol 1.21.1
    { host: '15.235.212.121', port: 11867, username: 'Bot_Ringring', version: false } // false để tự dò bản 26.1.2
];

function startBot(server) {
    const bot = mineflayer.createBot({
        host: server.host,
        port: server.port,
        username: server.username,
        version: server.version,
        physicsEnabled: false,
        checkTimeoutInterval: 120000 
    });

    bot.on('spawn', () => console.log(`[${server.username}] Đã vào game!`));

    bot.on('end', (reason) => {
        console.log(`[${server.username}] Bị ngắt kết nối: ${reason}. Đang đợi 90s...`);
        setTimeout(() => startBot(server), 90000);
    });

    bot.on('error', (err) => console.log(`[${server.username}] Lỗi: ${err.message}`));
}

servers.forEach(server => startBot(server));
                   
