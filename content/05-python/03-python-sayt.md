---
title: Python saytni ISPmanager orqali ishga tushirish
description: Python ishlov beruvchili sayt yaratish, server.py, port va socket, requirements.txt, qayta ishga tushirish va loglar.
---
ISPmanager Python ilovangizni **PM2** jarayon menejeri orqali ishga tushiradi: dastur xato bilan to'xtasa yoki server qayta yuklansa, u avtomatik qayta ishga tushadi.

## Sayt yaratish

1. **Sites** (Сайты) → **Create site** (Создать сайт).
2. Domen nomini kiriting.
3. **Handler** (Обработчик): **Python**.
4. **Python version**: 3.12 (tavsiya etiladi) yoki boshqa versiya.
5. **Application mode** (Режим работы): **Python web server**.
6. **Path to server** (Путь к серверу): `server.py` — ilovangizni ishga tushiradigan fayl (sayt papkasiga nisbatan).
7. **Connection method**: **Socket** (standart) yoki **Port**.
8. **SSL** va HTTPS ga yo'naltirishni yoqing va saqlang.

Panel sayt papkasida quyidagilarni tayyorlaydi:

```text
~/www/misol.uz/
├── .venv/              # virtual muhit (Python va pip)
├── requirements.txt    # kutubxonalar ro'yxati
├── server.py           # namunaviy server (o'zingiznikiga almashtirasiz)
└── ecosystem.config.js # PM2 sozlamasi (panel boshqaradi)
```

Sayt kartasida Python va pip yo'llari ko'rsatiladi, masalan: `/var/www/<login>/data/www/misol.uz/.venv/bin/python3.12`.

## Ilova qanday manzilda tinglashi kerak

ISPmanager ilovangizga muhit o'zgaruvchilari orqali manzil beradi. Ilovangiz ularni o'qishi shart:

| O'zgaruvchi | Qachon | Nima |
|---|---|---|
| `SOCKET` | Connection method = Socket | Unix socket fayli yo'li |
| `PORT` va `INSTANCE_HOST` | Connection method = Port | Tinglanadigan port va manzil |

nginx tashqi so'rovlarni shu socket yoki portga uzatadi. Ikkala holatda ishlaydigan tayyor namunalar: [Flask](/python/flask/), [Django](/python/django/), [FastAPI](/python/fastapi/).

## Kutubxonalarni o'rnatish

**Panel orqali:** `requirements.txt` ga kutubxonalarni yozing, saytni tanlab **Pip install** amalini bosing.

**Terminal orqali:**

```bash
cd ~/www/misol.uz
source .venv/bin/activate
pip install -r requirements.txt
```

## Kodni yangilagandan keyin

Panelda saytni tanlab **Restart (Python)** amalini bosing. Yoki shunchaki dastur jarayonini to'xtating — PM2 uni yangi kod bilan darhol qayta ishga tushiradi:

```bash
pkill -u "$USER" -f server.py
```

## Loglar

Ilovangiz chiqargan matn va xatolar shu fayllarda:

```bash
tail -n 50 ~/.pm2/logs/misol.uz-out.log
tail -n 50 ~/.pm2/logs/misol.uz-error.log
```

Sayt «502 Bad Gateway» ko'rsatsa, avvalo `-error.log` ni o'qing: odatda u yerda o'rnatilmagan kutubxona yoki koddagi xato yoziladi. Batafsil: [Python: muammolar va yechimlar](/python/muammolar/).

## Python versiyasini o'zgartirish

Sayt sozlamalarida **Python version** ni o'zgartiring. Panel yangi versiya uchun `.venv` ni qayta yaratadi, shuning uchun keyin kutubxonalarni qayta o'rnating (**Pip install**).
