---
title: Cron — rejalashtirilgan vazifalar
description: Skriptlarni jadval bo'yicha avtomatik ishga tushirish, Python va PHP misollari, vaqt sintaksisi.
---
Cron skriptni belgilangan vaqtda o'zi ishga tushiradi: zaxira nusxa olish, hisobot yuborish, ma'lumotlarni yangilash va hokazo.

## Panel orqali

1. **Scheduler (CRON)** (Планировщик) → **Create**.
2. **Command** maydoniga buyruqni to'liq yo'llar bilan yozing (misollar pastda).
3. Jadvalni tanlang (har kuni, har soat va h.k.) yoki qo'lda kiriting.
4. Saqlang.

Vazifalar soni tarifga bog'liq: **Nano** — 2, **Mini** — 3, **Start** — 5, **Plus** — 10, **Standard** — 12, **Smart** — 20, **Expert** — 30, **Max** — 50, **Mega** — 75, **Ultra** — cheklanmagan.

## Buyruq misollari

Python skript (virtual muhit Python'i bilan):

```bash
/var/www/<login>/data/venv/bin/python /var/www/<login>/data/scripts/report.py >> /var/www/<login>/data/logs/report.log 2>&1
```

PHP skript (sayt versiyasi bilan):

```bash
/opt/alt/php84/usr/bin/php /var/www/<login>/data/www/misol.uz/cron.php
```

WordPress cron:

```bash
cd /var/www/<login>/data/www/misol.uz && /usr/local/bin/wp cron event run --due-now >/dev/null 2>&1
```

Laravel:

```bash
cd /var/www/<login>/data/www/misol.uz && /opt/alt/php84/usr/bin/php artisan schedule:run >/dev/null 2>&1
```

:::warning Doim to'liq yo'l yozing
Cron sizning `~/.bashrc` faylingizni o'qimaydi, shuning uchun `python3` yoki `php` kabi qisqa buyruqlar boshqa versiyani ishga tushirishi yoki umuman topilmasligi mumkin.
:::

## Vaqt sintaksisi

```text
┌ daqiqa (0–59)
│ ┌ soat (0–23)
│ │ ┌ oy kuni (1–31)
│ │ │ ┌ oy (1–12)
│ │ │ │ ┌ hafta kuni (0–6, 0 = yakshanba)
* * * * *
```

| Yozuv | Ma'nosi |
|---|---|
| `*/5 * * * *` | Har 5 daqiqada |
| `0 * * * *` | Har soat boshida |
| `30 3 * * *` | Har kuni 03:30 da |
| `0 9 * * 1` | Har dushanba 09:00 da |
| `0 0 1 * *` | Har oyning 1-kuni yarim tunda |

Server vaqti — UTC (Toshkent vaqti UTC+5). Masalan, Toshkent bo'yicha 08:00 uchun soatga `3` yozing.

## Terminal orqali

`crontab -e` buyrug'i bilan ham vazifa qo'shishingiz mumkin; ular panelda ham ko'rinadi.
