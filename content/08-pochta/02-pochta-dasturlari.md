---
title: Pochta dasturlarini sozlash (IMAP, SMTP)
description: Outlook, Thunderbird, Gmail, iPhone va Android uchun IMAP, POP3 va SMTP sozlamalari.
---
## Sozlamalar

| | Server | Port | Shifrlash |
|---|---|---|---|
| **IMAP** (kiruvchi, tavsiya etiladi) | `isp.xosting.net` | `993` | SSL/TLS |
| **POP3** (kiruvchi) | `isp.xosting.net` | `995` | SSL/TLS |
| **SMTP** (chiquvchi) | `isp.xosting.net` | `465` | SSL/TLS |
| **SMTP** (muqobil) | `isp.xosting.net` | `587` | STARTTLS |

- **Login:** to'liq pochta manzili, masalan `info@misol.uz`.
- **Parol:** pochta qutisi paroli.
- **SMTP autentifikatsiya:** yoqilgan, kiruvchi server bilan bir xil login va parol.

:::note
Server nomi sifatida `isp.xosting.net` ni yozing: SSL sertifikat aynan shu nom uchun berilgan, shuning uchun dastur «sertifikat ishonchsiz» deb ogohlantirmaydi.
:::

## Telefon

**iPhone:** Sozlamalar → Pochta → Hisoblar → Hisob qo'shish → **Boshqa** → Pochta hisobi qo'shish. **IMAP** ni tanlang va yuqoridagi sozlamalarni kiriting.

**Android (Gmail ilovasi):** Hisob qo'shish → **Boshqa** → emailingiz → **Shaxsiy (IMAP)** → parol → kiruvchi va chiquvchi serverlarga `isp.xosting.net`.

## Gmail'da boshqa manzildan xat olish va yuborish

Gmail → Sozlamalar → **Akkauntlar va import**:

- **Boshqa akkauntdagi pochtani tekshirish** — POP3: `isp.xosting.net`, port `995`, SSL.
- **Xatni boshqa nomidan yuborish** — SMTP: `isp.xosting.net`, port `465`, SSL.

## Xat yuborilmayapti

| Muammo | Yechim |
|---|---|
| «Authentication failed» | Login to'liq manzil ekanini va parolni tekshiring |
| Ulanish vaqti tugadi (port 465/587) | Ba'zi provayderlar 25-portni yopadi; 465 yoki 587 dan foydalaning |
| Xatlar spamga tushadi | DKIM va SPF ni tekshiring: [Pochta qutisi yaratish](/pochta/pochta-qutisi/) |
