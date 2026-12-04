---
title: Pochta qutisi yaratish
description: Domeningizda info@misol.uz kabi pochta qutisi ochish, veb-pochta va yo'naltirish.
---
## 1. Pochta domeni

1. Panelda **Mail domains** (Почтовые домены) → **Create**.
2. Domeningizni kiriting (`misol.uz`). **DKIM** belgisini yoqing — xatlaringiz spamga tushmasligi uchun muhim.
3. Saqlang.

Domen NS orqali ulangan bo'lsa ([NS usuli](/domenlar/domen-ulash/#2-qadam-a-usul-ns-serverlarni-ozgartirish-tavsiya-etiladi)), MX, SPF va DKIM yozuvlari avtomatik qo'shiladi. A yozuv usulida ularni registratoringizda o'zingiz qo'shasiz: [kerakli yozuvlar](/domenlar/domen-ulash/#2-qadam-b-usul-faqat-a-yozuv-qoshish).

## 2. Pochta qutisi

1. **Mailboxes** (Почтовые ящики) → **Create**.
2. Nom (`info`), domen (`misol.uz`) va kuchli parol kiriting.
3. Kerak bo'lsa, quti hajmini (kvota) belgilang.

Pochta qutilari soni tarifingizga bog'liq.

## 3. Veb-pochta (Roundcube)

Brauzerda oching:

```text
https://misol.uz/roundcube/
```

Login — to'liq pochta manzili (`info@misol.uz`), parol — quti paroli.

## Yo'naltirish va avtojavob

Pochta qutisi sozlamalarida **Forward** (Пересылка) maydoniga boshqa manzilni yozsangiz, xatlar nusxasi u yerga ham yuboriladi. Roundcube'da **Settings → Filters** orqali avtojavob va saralash qoidalarini sozlaysiz.

:::tip Xatlar spamga tushmasligi uchun
- DKIM yoqilgan va SPF yozuvi bor bo'lsin.
- Saytdan xat yuborish (PHP `mail()`, WordPress) uchun ham shu domendagi manzilni yuboruvchi qiling.
- Ommaviy reklama xatlari yubormang — bu [shartlarda](https://xosting.net/terms) taqiqlangan.
:::
