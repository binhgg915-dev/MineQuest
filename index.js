const { Telegraf } = require("telegraf");

const bot = new Telegraf(process.env.BOT_TOKEN 8339825373:AAFJzeP0NMRkkvezzPKLx8i8Ue8rqPM2TAA);

// lưu tạm (demo, không mất dữ liệu khi restart)
const users = {};

function getUser(id) {
  if (!users[id]) {
    users[id] = { money: 0, diamond: 0 };
  }
  return users[id];
}

// start
bot.start((ctx) => {
  const u = getUser(ctx.from.id);

  ctx.reply(
`🎮 GAME BOT

💰 Tiền: ${u.money}
💎 Kim cương: ${u.diamond}

Lệnh:
/daily - nhận thưởng
/balance - xem ví`
  );
});

// daily
bot.command("daily", (ctx) => {
  const u = getUser(ctx.from.id);

  const money = Math.floor(Math.random() * 500) + 100;
  const diamond = Math.floor(Math.random() * 3);

  u.money += money;
  u.diamond += diamond;

  ctx.reply(
`🎁 Bạn nhận:
💰 +${money}
💎 +${diamond}`
  );
});

// balance
bot.command("balance", (ctx) => {
  const u = getUser(ctx.from.id);

  ctx.reply(
`📊 VÍ CỦA BẠN

💰 Tiền: ${u.money}
💎 Kim cương: ${u.diamond}`
  );
});

bot.launch();

console.log("Bot is running...");