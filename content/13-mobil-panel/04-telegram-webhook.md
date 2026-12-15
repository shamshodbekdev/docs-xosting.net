---
title: Telegram webhook
description: Telegram botni saytingizdagi skriptga mobil paneldan ulash, maxfiy kalit va kutilayotgan yangilanishlar.
---
Webhook bilan Telegram har bir xabarni saytingizdagi skriptga (masalan, `bot.php`) yuboradi. Bot doimiy ishlab turishi shart emas: skript faqat xabar kelganda ishga tushadi. PHP botlar uchun eng qulay usul shu.

## Ulash

1. **Yana → Webhook** ni oching.
2. @BotFather bergan bot tokenini joylang va **Botni ulash** tugmasini bosing. Panel botning hozirgi holatini ko'rsatadi: webhook manzili, kutilayotgan yangilanishlar soni va oxirgi xato.
3. Saytni tanlang va skript yo'lini yozing, masalan `/bot.php`. Boshqa manzil kerak bo'lsa, **Boshqa manzil** ni tanlab, to'liq `https://` manzilni kiriting.
4. **Webhook o'rnatish** tugmasini bosing.

:::note
Token telefoningizdan to'g'ridan-to'g'ri Telegram'ga yuboriladi. xosting.net serverlariga bormaydi va saqlanmaydi.
:::

Telegram faqat `https://` manzillarga va 443, 80, 88, 8443 portlariga yuboradi. Saytda SSL bo'lmasa, panel **Bepul sertifikat olish** tugmasini taklif qiladi ([SSL](/mobil-panel/ssl-bazalar-pochta/#ssl-sertifikat)).

## Maxfiy kalit

**Maxfiy kalit** ni yoqsangiz, panel tasodifiy kalit yaratadi. Uni nusxalab, skriptingizga qo'ying. Telegram bu kalitni har bir so'rovda `X-Telegram-Bot-Api-Secret-Token` sarlavhasida yuboradi. Skriptingizda uni solishtiring va mos kelmagan so'rovlarni rad eting:

```php
<?php
$secret = 'shu-yerga-maxfiy-kalit';
if (($_SERVER['HTTP_X_TELEGRAM_BOT_API_SECRET_TOKEN'] ?? '') !== $secret) {
    http_response_code(403);
    exit;
}
$update = json_decode(file_get_contents('php://input'), true);
// $update['message']['text'] bilan ishlang
```

## Kutilayotgan yangilanishlar

Bot ishlamay turgan paytda kelgan xabarlar Telegram'da navbatda turadi. Ularni o'tkazib yuborish uchun webhook o'rnatishda **Kutilayotgan yangilanishlarni o'chirish** ni belgilang.

## Muammolar

- **Oxirgi xato** maydoniga qarang. `404` bo'lsa, skript yo'li noto'g'ri. `500` bo'lsa, skriptda xato bor: saytning xatolar logini tekshiring.
- Botni boshqa joyga ko'chirsangiz yoki long polling'ga qaytsangiz, **Webhook'ni o'chirish** tugmasini bosing.

Python botlar uchun: [Telegram bot](/python/telegram-bot/).
