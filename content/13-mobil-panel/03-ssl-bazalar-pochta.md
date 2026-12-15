---
title: SSL, bazalar, pochta, FTP va cron
description: Mobil panelda bepul SSL olish, MySQL baza va phpMyAdmin, pochta qutilari, FTP hisoblar va cron vazifalar.
---
## SSL sertifikat

**Yana → SSL boshqaruvi** barcha saytlaringizning HTTPS holatini ko'rsatadi: **Ishonchli**, **Muddati tugayapti**, **Chiqarilmoqda** yoki **HTTPS yo'q**.

1. HTTPS'siz saytni tanlang va **Bepul sertifikat olish** tugmasini bosing.
2. Sertifikat qaysi nomlar uchun chiqishini belgilang (masalan, `example.uz` va `www.example.uz`). Har bir nom DNS'da serverimizga qaratilgan bo'lishi kerak. Qaratilmagan nom bo'lsa, panel qaysi biri ekanini va qaysi IP manzilga o'zgartirish kerakligini aytadi.
3. **Sertifikat olish** tugmasini bosing. Odatda 1–5 daqiqa ketadi, sahifa o'zi yangilanadi va tayyor bo'lgach HTTPS o'zi yoqiladi.

Let's Encrypt sertifikati muddati tugashidan oldin avtomatik yangilanadi. Bir sayt uchun bir vaqtda faqat bitta buyurtma beriladi. Buyurtma ketayotganda kuting, qayta bosish shart emas.

Sotib olingan sertifikatingiz bo'lsa, **O'z sertifikatini yuklash** orqali CRT, KEY va CA bundle'ni joylang. Kalit faqat serverda saqlanadi.

Batafsil: [SSL sertifikat](/domenlar/ssl-sertifikat/).

## Bazalar va phpMyAdmin

1. **Yana → Ma'lumotlar bazalari → Yangi baza**.
2. Baza nomini yozing. Foydalanuvchi nomini bo'sh qoldirsangiz, baza nomi ishlatiladi.
3. Yaratilgach, panel ulanish ma'lumotlarini (host, baza, foydalanuvchi, parol) ko'rsatadi. Ularni darhol saqlab qo'ying: parol qayta ko'rsatilmaydi. Unutib qo'ysangiz, **Parolni o'zgartirish** bilan yangisini oling.

**phpMyAdmin** tugmasi bazani parolsiz, bir bosishda ochadi: jadvallarni ko'rish, tahrirlash, import va eksport qilish mumkin. Kirib bo'lmasa, baza parolini o'zgartirib, qayta urining.

Batafsil: [MySQL baza](/bazalar/mysql-baza/).

## Pochta

1. **Yana → Pochta → Pochta domeni qo'shish**: domeningizni (masalan, `example.uz`) yozing.
2. **Yangi pochta qutisi**: manzil (`info`) va parolni kiriting. Hajm chegarasini `0` qoldirsangiz, cheklovsiz bo'ladi.
3. **DNS yozuvlari** bo'limidagi TXT yozuvlarni (SPF, DKIM) domeningizning DNS'iga qo'shing. Ularsiz xatlaringiz spamga tushishi mumkin.

Pochtani brauzerda **Veb-pochta** (`https://mail.xosting.net/roundcube`) orqali yoki telefon va kompyuterdagi pochta dasturida o'qiysiz:

| | Server | Port |
|---|---|---|
| Kiruvchi (IMAP) | `mail.xosting.net` | 993 (SSL) |
| Chiquvchi (SMTP) | `mail.xosting.net` | 465 (SSL) |

Login — to'liq pochta manzili. Batafsil: [Pochta dasturlari](/pochta/pochta-dasturlari/).

## FTP

**Yana → FTP hisoblar → Yangi FTP hisob**. Papkani bo'sh qoldirsangiz, hisob butun uy papkasiga kiradi. Faqat bitta saytga ruxsat berish uchun, masalan, `www/example.uz` ni yozing. Bu dasturchiga kirish berganda qulay.

FileZilla yoki boshqa dasturda server `ftp.xosting.net`, port `21`.

## Cron vazifalar

**Yana → Cron vazifalar → Yangi cron vazifa**.

1. Buyruqni yozing, masalan `php ~/www/example.uz/artisan schedule:run`.
2. Jadvalni tanlang: har 5 yoki 15 daqiqada, har soatda, har kuni 03:00 da, dushanba 04:00 da yoki har oyning 1-sanasida. **Boshqa** bandida jadvalni o'zingiz yozasiz: daqiqa, soat, kun, oy, hafta kuni.

Vazifani o'chirmasdan vaqtincha to'xtatish ham mumkin. Batafsil: [Cron](/terminal/cron/).
