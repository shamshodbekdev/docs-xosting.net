---
title: Hisobingizni himoyalash
description: Parollar, SSH kalitlar, tokenlar, sayt yangilanishlari va buzilish belgilari.
---
## Parollar

- Kabinet, panel, FTP, baza va pochta uchun **har xil** kuchli parol ishlating (kamida 12 belgi).
- Parollarni parol menejerida saqlang (Bitwarden, 1Password, KeePass).
- Panel parolini kabinetdagi **Panel paroli** tugmasi bilan istalgan vaqtda yangilaysiz.

## SSH va tokenlar

- Serverga faqat [SSH kalit bilan](/terminal/ssh-ulanish/) kiriladi — shaxsiy kalitingizni hech kimga bermang.
- Bot tokenlari, API kalitlar va baza parollarini kodga emas, `.env` fayliga yozing va `chmod 600 .env` qiling.
- `.env` faylini Git'ga qo'shmang: `.gitignore` ga yozing.

## Saytlar

- CMS (WordPress, Joomla), mavzu va plaginlarni muntazam yangilang.
- Eng yangi PHP va Python versiyasidan foydalaning.
- Ishlatilmayotgan saytlar, eski zaxira arxivlar va test fayllarni o'chiring.
- Fayllarga `777` ruxsat bermang.

## Buzilish belgilari

Saytda begona havolalar yoki reklama paydo bo'lsa, fayllar o'zgarsa yoki pochta orqali spam ketayotgan bo'lsa:

1. Barcha parollarni almashtiring.
2. CMS va plaginlarni yangilang.
3. Kerak bo'lsa, [zaxira nusxadan tiklang](/xavfsizlik/zaxira-nusxalar/).
4. [Yordam xizmatiga](/yordam/yordamga-murojaat/) xabar bering — tekshirishga yordam beramiz.

:::note
Hech qachon xosting.net xodimlari sizdan parolingizni Telegram yoki telefon orqali so'ramaydi.
:::
