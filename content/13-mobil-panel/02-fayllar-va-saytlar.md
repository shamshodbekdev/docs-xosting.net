---
title: Fayllar va saytlar
description: Mobil panelda fayl yuklash, tahrirlash, arxivlash; sayt qo'shish, PHP versiyasi, HTTPS va tezlik sozlamalari.
---
## Fayllar

**Fayllar** bo'limi hostingingizning uy papkasini ochadi. Saytlar `www` papkasida turadi: masalan, `www/example.uz`.

- **Yuklash:** pastdagi **+** tugmasi → **Yuklash**. Bitta fayl 512 MB gacha bo'lishi mumkin. Ko'p fayl bo'lsa, ularni zip qilib yuklang va panelda oching. Bu tezroq.
- **Yangi papka** va **Yangi fayl** ham shu menyuda.
- **Tahrirlash:** matnli faylni (PHP, HTML, `.env`, `.htaccess`) bosing. 2 MB gacha bo'lgan fayllar panelning o'zida tahrirlanadi, kattarog'ini yuklab olib tahrirlang.
- **Fayl menyusi:** fayl yonidagi **⋮** tugmasi nomini o'zgartirish, yuklab olish, nusxalash, ko'chirish va o'chirish amallarini ochadi.
- **Bir nechta fayl bilan ishlash:** faylni bosib turing va boshqalarini belgilang. Pastda chiqadigan panel orqali ularni ko'chirish, nusxalash, zip arxivga joylash yoki o'chirish mumkin.
- **Arxivni ochish:** zip, tar yoki tar.gz fayl yonidagi **⋮** tugmasini bosing va **Shu yerga ochish** ni tanlang. Bir xil nomli fayllar bo'lsa, panel ularni almashtirish-almashtirmaslikni so'raydi.
- **Ruxsatlar:** **⋮** menyusidagi **Ruxsatlar** bandida egasi, guruh va boshqalar uchun o'qish, yozish va ishga tushirish huquqlarini belgilaysiz. Odatda fayllar uchun 644, papkalar uchun 755 yetarli.

:::warning
O'chirilgan fayllarni panel orqali qaytarib bo'lmaydi. Kerakli faylni tasodifan o'chirsangiz, [zaxira nusxadan](/xavfsizlik/zaxira-nusxalar/) tiklang.
:::

Disk to'lsa, fayl saqlanmaydi va panel **Disk to'lgan** deb xabar beradi. Keraksiz fayllarni o'chiring yoki [tarifni oshiring](/tolovlar/tarifni-ozgartirish/).

## Sayt qo'shish

1. **Saytlar → Sayt qo'shish** tugmasini bosing.
2. Domeningizni yozing, masalan `example.uz`. Domen DNS'i serverlarimizga yo'naltirilgan bo'lishi kerak ([Domen ulash](/domenlar/domen-ulash/)).
3. PHP versiyasini tanlang va saqlang.

Sayt fayllari `www/example.uz` papkasida paydo bo'ladi. Ularni ochish uchun sayt sahifasidagi **Sayt fayllarini ochish** tugmasini bosing.

:::note
`xosting.net` dagi bepul manzil (masalan, `xs12.xosting.net`) hostingingizga avtomatik beriladi. Yangi `xosting.net` nomlarini qo'shib bo'lmaydi, o'zingizning domeningizni ulang.
:::

## Sayt sozlamalari

Saytni bosing. Sozlamalar guruhlarga bo'lingan:

- **PHP versiyasi:** saytingiz talab qiladigan versiyani tanlang. Batafsil: [PHP sozlamalari](/saytlar/php-sozlamalari/).
- **Xavfsizlik:** SSL sertifikat, **HTTP'dan HTTPS'ga yo'naltirish** va **HSTS** (brauzer saytni har doim HTTPS orqali ochadi). HSTS'ni faqat HTTPS barqaror ishlayotganiga ishonch hosil qilganingizdan keyin yoqing.
- **www yo'naltirish:** `www.example.uz` ni `example.uz` ga yoki aksincha yo'naltirish.
- **Tezlik:** **Gzip siqish** va **Statik fayllarni keshlash**. Ikkalasi ham sahifalarni tezroq ochadi, odatda yoqib qo'ygan ma'qul.

Saytni vaqtincha o'chirish uchun **To'xtatish** tugmasi bor, qayta yoqish uchun **Saytni yoqish**. Saytni o'chirsangiz, uning fayllari uy papkangizda qoladi.
