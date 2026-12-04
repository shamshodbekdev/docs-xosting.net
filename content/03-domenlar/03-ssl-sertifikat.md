---
title: SSL sertifikat (HTTPS)
description: Let's Encrypt bepul SSL sertifikatini olish, avtomatik yangilash va HTTPS ga yo'naltirish.
---
Barcha tariflarda Let's Encrypt SSL sertifikatlari bepul va har 60–90 kunda avtomatik yangilanadi.

:::warning Avval domen ulansin
Sertifikat faqat domeningiz bizning serverga yo'naltirilgandan keyin beriladi: [Domenni hostingga ulash](/domenlar/domen-ulash/). Aks holda Let's Encrypt domenni tekshira olmaydi.
:::

## Sertifikat olish

1. ISPmanager'da **SSL certificates** (SSL-сертификаты) bo'limini oching.
2. **Create** (Создать) → **Let's Encrypt** turini tanlang.
3. Saytingizni tanlang va `www` varianti ham qo'shilganini tekshiring.
4. Saqlang. Bir necha daqiqada sertifikat chiqadi va saytga ulanadi.

Ko'pincha sayt yaratishda **SSL** va **Redirect HTTP-requests to HTTPS** belgilarini qo'ysangiz, sertifikat avtomatik olinadi.

## HTTPS ga majburiy yo'naltirish

**Sites** (Сайты) bo'limida saytni oching va **Redirect HTTP-requests to HTTPS** (Перенаправлять HTTP-запросы в HTTPS) belgisini yoqing. Endi `http://` bilan kirgan har bir mehmon `https://` ga o'tkaziladi.

## Muammolar

| Xabar | Sababi va yechimi |
|---|---|
| Domen tekshiruvdan o'tmadi | DNS hali tarqalmagan yoki domen boshqa serverga qaragan. `dig +short misol.uz` natijasini tekshiring. |
| Brauzer «xavfsiz emas» demoqda | Sahifada `http://` orqali yuklangan rasm yoki skriptlar bor. Ularni `https://` ga o'zgartiring. |
| Juda ko'p urinish | Let's Encrypt bir domen uchun so'rovlar sonini cheklaydi. Bir soat kutib qayta urinib ko'ring. |
