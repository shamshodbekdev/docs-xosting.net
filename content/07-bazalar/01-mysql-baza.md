---
title: MySQL yoki PostgreSQL baza yaratish
description: Ma'lumotlar bazasi va foydalanuvchisini yaratish, phpMyAdmin, ulanish parametrlari, import va eksport.
---
Hostingda **MySQL 8.0** va **PostgreSQL** mavjud. Bazalar soni tarifingizga bog'liq ([tariflar](/boshlash/tarif-va-buyurtma/#tariflar)).

## Baza yaratish

1. Panelda **Databases** (Базы данных) → **Create** (Создать).
2. **Name**: baza nomi (masalan, `shop`).
3. **Database server**: **MySQL** yoki **PostgreSQL**.
4. **User**: yangi foydalanuvchi yarating, nomi va kuchli parol bering (yoki **Generate** tugmasi).
5. Saqlang va nom, foydalanuvchi, parolni yozib oling.

## Ulanish parametrlari

| Parametr | MySQL | PostgreSQL |
|---|---|---|
| Host | `localhost` | `localhost` |
| Port | `3306` | `5432` |
| Baza nomi | yaratgan nomingiz | yaratgan nomingiz |
| Foydalanuvchi va parol | yaratganingiz | yaratganingiz |
| Kodlash | `utf8mb4` | `UTF8` |

PHP (PDO) misoli:

```php
$pdo = new PDO('mysql:host=localhost;dbname=BAZA_NOMI;charset=utf8mb4', 'BAZA_FOYDALANUVCHISI', 'BAZA_PAROLI');
```

Python (PyMySQL) misoli:

```python
import pymysql

connection = pymysql.connect(host="localhost", user="BAZA_FOYDALANUVCHISI", password="BAZA_PAROLI", database="BAZA_NOMI", charset="utf8mb4")
```

:::note Tashqaridan ulanish
Xavfsizlik uchun MySQL faqat server ichidan (saytlaringiz va terminaldan) ochiq. Kompyuteringizdan ulanish kerak bo'lsa, SSH tunnel ishlating: [SSH orqali ulanish](/terminal/ssh-ulanish/#mysql-ga-ssh-tunnel-orqali-ulanish).
:::

## phpMyAdmin

**Databases** bo'limida bazani tanlang va **phpMyAdmin** (yoki PostgreSQL uchun **phpPgAdmin**) tugmasini bosing — u avtomatik kirgan holda ochiladi.

## Import va eksport

**phpMyAdmin orqali:** bazani tanlang → **Import** → SQL faylni tanlang → **Go**. Eksport — **Export** yorlig'i.

**Terminal orqali** (katta bazalar uchun tezroq):

```bash
# eksport (zaxira nusxa)
mysqldump -u BAZA_FOYDALANUVCHISI -p BAZA_NOMI > backup.sql

# import
mysql -u BAZA_FOYDALANUVCHISI -p BAZA_NOMI < backup.sql
```

PostgreSQL uchun:

```bash
pg_dump -h localhost -U BAZA_FOYDALANUVCHISI BAZA_NOMI > backup.sql
psql -h localhost -U BAZA_FOYDALANUVCHISI BAZA_NOMI < backup.sql
```

:::warning
Parolni buyruqning o'ziga yozmang (`-pPAROL`): u buyruqlar tarixida qoladi. `-p` dan keyin parolni so'raganda kiriting.
:::
