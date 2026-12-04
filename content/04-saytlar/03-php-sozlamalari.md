---
title: PHP versiyasi va sozlamalari
description: Sayt uchun PHP versiyasini tanlash, kengaytmalar va php.ini parametrlarini o'zgartirish.
---
## Mavjud versiyalar

Saytlar uchun PHP **5.6, 7.4, 8.1, 8.2, 8.3 va 8.4** mavjud. Standart versiya — **8.4**. Ishlov berish rejimi — LSAPI (tez va har bir hisob uchun alohida).

## Versiyani o'zgartirish

1. **Sites** (Сайты) bo'limida saytni oching.
2. **PHP version** (Версия PHP) ro'yxatidan kerakli versiyani tanlang.
3. Saqlang. O'zgarish bir necha soniyada kuchga kiradi.

:::warning
Eski versiyalar (5.6, 7.4) xavfsizlik yangilanishlarini olmaydi. Ularni faqat eski sayt yangilanguncha ishlating.
:::

## php.ini parametrlari

Saytni oching → **PHP settings** bo'limida `memory_limit`, `upload_max_filesize`, `post_max_size`, `max_execution_time` va boshqalarni o'zgartirasiz.

## Buyruq qatorida PHP

Terminalda `php` buyrug'i PHP 8.0 ni ishga tushiradi. Saytingiz versiyasini ishlatish uchun to'liq yo'lni yozing:

```bash
/opt/alt/php84/usr/bin/php -v
/opt/alt/php84/usr/bin/php artisan migrate
```

Composer o'rnatish (bir marta):

```bash
cd ~
/opt/alt/php84/usr/bin/php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
/opt/alt/php84/usr/bin/php composer-setup.php --install-dir=$HOME/bin --filename=composer
rm composer-setup.php
/opt/alt/php84/usr/bin/php ~/bin/composer --version
```
