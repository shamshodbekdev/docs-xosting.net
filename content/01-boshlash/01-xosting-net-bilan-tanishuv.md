---
title: xosting.net bilan tanishuv
description: Qaysi saytda nima qilinadi, hosting qanday ishlaydi va qaysi texnologiyalar ishlatiladi.
---
xosting.net — O'zbekiston uchun virtual hosting: saytlar, Python va Node.js ilovalari, Telegram botlar, pochta va ma'lumotlar bazalari bitta hisobda.

## Bizning saytlarimiz

| Manzil | Nima uchun |
|---|---|
| [xosting.net](https://xosting.net) | Tariflar, domen qidirish, onlayn chat |
| [auth.xosting.net](https://auth.xosting.net) | Ro'yxatdan o'tish, kirish, parolni tiklash |
| [my.xosting.net](https://my.xosting.net) | Shaxsiy kabinet: xizmatlar, to'lovlar, hisob-fakturalar, yordam |
| `https://isp.xosting.net:1500` | ISPmanager 6 boshqaruv paneli: saytlar, fayllar, pochta, bazalar |
| [docs.xosting.net](https://docs.xosting.net) | Shu qo'llanmalar |
| [bot.xosting.net](https://bot.xosting.net) | Telegram bot webhook'ini sozlash uchun bepul vosita |

## Hosting qanday tuzilgan

- **Boshqaruv paneli:** ISPmanager 6. Unda saytlar, domenlar, SSL, pochta, ma'lumotlar bazalari, fayllar, cron va zaxira nusxalar boshqariladi.
- **Izolyatsiya:** CloudLinux. Har bir hisob o'z muhitida (CageFS) ishlaydi va o'z tarifining CPU, xotira va jarayon cheklovlariga ega. Qo'shni hisob sizning saytingizni sekinlashtira olmaydi.
- **Disk:** NVMe SSD.
- **Tillar va muhitlar:** PHP 5.6 – 8.4, Python 3.10 – 3.14, Node.js 12 – 26, MySQL 8.0, PostgreSQL.
- **SSL:** Let's Encrypt sertifikatlari bepul va avtomatik yangilanadi.
- **Server joylashuvi:** Niderlandiya (Amsterdam) data-markazi.

## Qayerdan boshlash kerak

1. [Ro'yxatdan o'ting](/boshlash/royxatdan-otish/).
2. [Tarif tanlab, buyurtma bering](/boshlash/tarif-va-buyurtma/).
3. [Boshqaruv paneliga kiring](/boshlash/panelga-kirish/).
4. Saytingizni joylang: [PHP sayt](/saytlar/sayt-yaratish/), [Python](/python/python-sayt/) yoki [Node.js](/nodejs/nodejs-ilova/).
