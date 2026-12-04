---
title: WordPress o'rnatish
description: WordPress'ni ma'lumotlar bazasi bilan bir necha daqiqada qo'lda yoki WP-CLI orqali o'rnatish.
---
## 1. Tayyorgarlik

1. PHP ishlov beruvchili [sayt yarating](/saytlar/sayt-yaratish/).
2. [MySQL baza yarating](/bazalar/mysql-baza/) va baza nomi, foydalanuvchi va parolni yozib oling.

## 2. WP-CLI bilan o'rnatish (tez)

[Shell-client yoki SSH](/terminal/shell-client/) ni oching va saytingiz papkasida bajaring (`misol.uz`, baza ma'lumotlari va admin ma'lumotlarini o'zingiznikiga almashtiring):

```bash
cd ~/www/misol.uz
rm -f index.html
wp core download --locale=uz_UZ
wp config create --dbname=BAZA_NOMI --dbuser=BAZA_FOYDALANUVCHISI --dbpass='BAZA_PAROLI' --dbhost=localhost
wp core install --url=https://misol.uz --title="Mening saytim" --admin_user=admin --admin_password='KUCHLI_PAROL' --admin_email=siz@misol.uz
```

Tayyor: `https://misol.uz/wp-admin` orqali kiring.

## 3. Qo'lda o'rnatish

1. [wordpress.org/download](https://wordpress.org/download/) dan ZIP arxivni yuklab oling.
2. [Fayl menejeri](/saytlar/fayllarni-yuklash/) orqali uni `www/misol.uz/` ga yuklang va oching. `wordpress/` ichidagi fayllarni bir papka yuqoriga ko'chiring.
3. Saytingizni brauzerda oching va o'rnatish ustasida baza ma'lumotlarini kiriting. **Database host**: `localhost`.

## Xavfsizlik bo'yicha maslahatlar

- Admin loginini `admin` emas, boshqa nom qiling va kuchli parol qo'ying.
- WordPress, mavzu va plaginlarni muntazam yangilang; ishlatilmaydigan plaginlarni o'chiring.
- Faqat rasmiy katalogdagi plaginlarni o'rnating.
