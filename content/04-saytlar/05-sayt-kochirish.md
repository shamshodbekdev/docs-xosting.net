---
title: Saytni boshqa hostingdan ko'chirish
description: Saytni bepul ko'chirib berish xizmati yoki o'zingiz fayllar va bazani ko'chirish.
---
## Bepul ko'chirish

Saytingizni biz ko'chirib beramiz — bepul. [Yordam xizmatiga](/yordam/yordamga-murojaat/) yozing va quyidagilarni yuboring:

- eski hosting paneliga kirish ma'lumotlari (yoki FTP va baza ma'lumotlari);
- ko'chiriladigan domenlar ro'yxati.

:::warning
Parollarni faqat kabinetdagi murojaat yoki @xosting_support orqali yuboring. Ko'chirish tugagach, eski hostingdagi parollarni almashtiring.
:::

## O'zingiz ko'chirish

1. **Fayllar:** eski hostingda sayt papkasini ZIP arxivga oling, yuklab oling va [bu yerga yuklang](/saytlar/fayllarni-yuklash/).
2. **Baza:** eski hostingdagi phpMyAdmin'da bazani **Export** (SQL) qiling. Bu yerda [yangi baza yarating](/bazalar/mysql-baza/) va phpMyAdmin'da **Import** qiling.
3. **Sozlamalar:** sayt konfiguratsiyasida (masalan, `wp-config.php`) yangi baza nomi, foydalanuvchi va parolni yozing. Baza hosti — `localhost`.
4. **Tekshirish:** domenni o'zgartirishdan oldin saytni `hosts` fayli orqali tekshiring: [Sayt yaratish](/saytlar/sayt-yaratish/#saytni-tekshirish).
5. **Domen:** hammasi ishlasa, [domenni ulang](/domenlar/domen-ulash/).

Katta bazani terminal orqali import qilish:

```bash
mysql -u BAZA_FOYDALANUVCHISI -p BAZA_NOMI < backup.sql
```
