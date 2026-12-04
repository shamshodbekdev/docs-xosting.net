---
title: Domenni hostingga ulash
description: Domeningizni xosting.net hostingiga NS yoki A yozuv orqali yo'naltirish.
---
Domeningiz (masalan, `misol.uz`) qayerda ro'yxatdan o'tgan bo'lishidan qat'i nazar, uni hostingga ikki usulda ulash mumkin.

## 1-qadam: saytni panelda yarating

Avval ISPmanager'da domeningiz uchun sayt yarating: [Sayt yaratish](/saytlar/sayt-yaratish/). Shunda panel domen uchun DNS zonani ham avtomatik yaratadi.

## 2-qadam, A usul: NS serverlarni o'zgartirish (tavsiya etiladi)

Domen registratoringiz panelida domenning NS (nameserver) yozuvlarini quyidagilarga almashtiring:

```text
ns1.xosting.net
ns2.xosting.net
```

Shundan so'ng barcha DNS yozuvlari (sayt, pochta, SPF, DKIM) ISPmanager'da **Domain names** (Доменные имена) bo'limida avtomatik boshqariladi.

## 2-qadam, B usul: faqat A yozuv qo'shish

DNS ni o'z registratoringizda qoldirmoqchi bo'lsangiz, u yerda quyidagi yozuvlarni qo'shing:

| Turi | Nomi | Qiymati |
|---|---|---|
| A | `@` | `82.23.250.213` |
| A | `www` | `82.23.250.213` |

Pochta ham shu serverda bo'lsa, qo'shimcha ravishda:

| Turi | Nomi | Qiymati |
|---|---|---|
| MX | `@` | `mail.misol.uz` (ustuvorlik 10) |
| A | `mail` | `82.23.250.213` |
| TXT | `@` | `v=spf1 ip4:82.23.250.213 a mx ~all` |

DKIM yozuvini ISPmanager'dagi **Mail domains** (Почтовые домены) bo'limidan oling: pochta domenini oching va DKIM kalitini nusxalang.

## Qancha kutish kerak

DNS o'zgarishlari odatda 15 daqiqadan bir necha soatgacha, ba'zan 24 soatgacha tarqaladi. Tekshirish uchun:

```bash
dig +short misol.uz
dig +short NS misol.uz
```

Natijada `82.23.250.213` (yoki `ns1.xosting.net` / `ns2.xosting.net`) chiqsa, domen ulangan.

:::tip Keyingi qadam
Domen ulangach, bepul SSL sertifikatini oling: [SSL sertifikat (HTTPS)](/domenlar/ssl-sertifikat/).
:::
