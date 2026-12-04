---
title: Sayt yaratish
description: ISPmanager'da yangi sayt qo'shish, ishlov beruvchini (PHP, Python, Node.js) tanlash va fayllar qayerda turishi.
---
## Yangi sayt

1. [Boshqaruv paneliga kiring](/boshlash/panelga-kirish/).
2. **Sites** (Сайты) bo'limida **Create site** (Создать сайт) tugmasini bosing.
3. **Domain name**: domeningizni kiriting, masalan `misol.uz`. `www.misol.uz` taxallusi avtomatik qo'shiladi.
4. **Handler** (Обработчик) ni tanlang:
   - **PHP** — WordPress, Laravel va boshqa PHP saytlar uchun;
   - **Python** — Flask, Django, FastAPI yoki bot uchun ([Python sayt](/python/python-sayt/));
   - **Node.js** — Express, Next.js va boshqalar uchun ([Node.js ilova](/nodejs/nodejs-ilova/));
   - handlersiz — faqat HTML/CSS/JS fayllar uchun.
5. **SSL** va **Redirect HTTP-requests to HTTPS** belgilarini yoqing.
6. **Create** (Создать) tugmasini bosing.

:::note Sayt soni cheklovi
Tarifingizdagi saytlar soni [tariflar jadvalida](/boshlash/tarif-va-buyurtma/#tariflar) ko'rsatilgan. Chegaraga yetganda panel yangi sayt yaratishga ruxsat bermaydi.
:::

## Fayllar qayerda

Har bir sayt fayllari quyidagi papkada turadi:

```text
/var/www/<login>/data/www/misol.uz/
```

`<login>` — panel loginingiz (masalan, `uxs11df0`). Sayt ochilganda shu papkadagi `index.php` yoki `index.html` ko'rsatiladi.

## Saytni tekshirish

Domen hali ulanmagan bo'lsa, hostingingizning bepul texnik manzilida (masalan, `xs1.xosting.net`) tekshiring yoki kompyuteringizning `hosts` fayliga vaqtincha qator qo'shing:

```text
82.23.250.213  misol.uz www.misol.uz
```

:::tip
Keyingi qadam: [fayllarni yuklash](/saytlar/fayllarni-yuklash/) va [domenni ulash](/domenlar/domen-ulash/).
:::
