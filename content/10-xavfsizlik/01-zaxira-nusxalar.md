---
title: Zaxira nusxalar
description: Avtomatik zaxira nusxalar, fayl yoki bazani tiklash va o'z nusxangizni olish.
---
## Avtomatik nusxalar

**Plus** va undan yuqori tariflarda (Plus, Standard, Smart, Expert, Max, Mega, Ultra) hisobingizning kunlik zaxira nusxasi olinadi: sayt fayllari, ma'lumotlar bazalari va pochta. Oxirgi **7 kunlik** nusxa saqlanadi.

## Tiklash

1. Panelda **Backups** (Резервные копии) bo'limini oching.
2. Kerakli sanadagi nusxani tanlang.
3. Nimani tiklashni belgilang: butun hisob, alohida sayt, baza yoki pochta qutisi.
4. **Restore** (Восстановить) ni bosing.

Faqat bitta faylni tiklash uchun nusxani oching va fayllar ro'yxatidan keraklisini tanlang.

:::warning
Tiklash joriy fayllarni nusxadagilar bilan almashtiradi. Avval hozirgi holatning ham nusxasini oling (pastda).
:::

## O'z nusxangizni olish

Muhim ma'lumotlaringizning nusxasini o'zingiz ham saqlang — ayniqsa **Start** tarifida.

```bash
cd ~
tar -czf sayt-$(date +%F).tar.gz www/misol.uz
mysqldump -u BAZA_FOYDALANUVCHISI -p BAZA_NOMI > baza-$(date +%F).sql
```

Arxivlarni [fayl menejeri yoki SFTP](/saytlar/fayllarni-yuklash/) orqali kompyuteringizga yuklab oling va keyin serverdan o'chiring: ular disk joyini egallaydi.
