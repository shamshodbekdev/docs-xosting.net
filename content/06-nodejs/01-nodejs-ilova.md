---
title: Node.js ilovasini ishga tushirish
description: Node.js ishlov beruvchili sayt, Express namunasi, npm paketlar, qayta ishga tushirish va loglar.
---
Node.js ilovalari ham Python kabi **PM2** orqali ishlaydi: xato bilan to'xtasa yoki server qayta yuklansa, avtomatik qayta ishga tushadi. Node.js 12 dan 26 gacha versiyalar mavjud; standart — **22 LTS**.

## Sayt yaratish

1. **Sites** (Сайты) → **Create site**.
2. **Handler**: **Node.js**, versiyani tanlang (tavsiya: 22).
3. **Path to server**: `server.js`.
4. **Connection method**: **Socket** (standart) yoki **Port**.
5. Saqlang. So'ng sayt papkasiga o'z `server.js` faylingizni joylang (pastdagi namuna).

## Express namunasi

Terminalda:

```bash
cd ~/www/misol.uz
npm init -y
npm install express
```

`server.js`:

```js
const fs = require("fs");
const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Salom, xosting.net! Node.js ishlayapti.");
});

const socket = process.env.SOCKET;
if (socket) {
  // ISPmanager: "Socket" connection — eski socket faylini o'chirish shart
  if (fs.existsSync(socket)) fs.unlinkSync(socket);
  app.listen(socket, () => fs.chmodSync(socket, 0o660));
} else {
  // ISPmanager: "Port" connection
  app.listen(process.env.PORT || 3000, process.env.INSTANCE_HOST || "127.0.0.1");
}
```

Panelda saytni tanlab **Restart** ni bosing.

## Kodni yangilash va loglar

Kodni o'zgartirgach, **Restart** ni bosing yoki jarayonni to'xtating — PM2 uni qayta ishga tushiradi:

```bash
pkill -u "$USER" -f server.js
tail -n 50 ~/.pm2/logs/misol.uz-error.log
```

## Next.js, Nuxt va boshqalar

Build'ni terminalda bajaring (`npm run build`), so'ng `server.js` da framework'ning production serverini `SOCKET` yoki `PORT` ga ulang. Build ko'p xotira talab qiladi: Nano, Mini yoki Start tarifida xotira yetmasa, build'ni kompyuteringizda qilib, natijani yuklang.

:::tip Telegram bot (Node.js)
grammY yoki Telegraf botini ham shu tarzda ishga tushirasiz: **Path to server** ga bot faylini (`bot.js`) yozing. Tokenni `.env` fayliga qo'ying — [Python botdagi kabi](/python/telegram-bot/#3-tokenni-env-fayliga-yozing).
:::
