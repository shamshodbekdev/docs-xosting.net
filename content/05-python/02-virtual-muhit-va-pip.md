---
title: Virtual muhit va pip
description: venv yaratish, requirements.txt, paketlarni o'rnatish va kompilyatsiya talab qiladigan paketlar bilan ishlash.
---
## Virtual muhit yaratish

```bash
cd ~/www/misol.uz
python3.12 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip
```

:::note
ISPmanager'da Python ishlov beruvchili sayt yaratsangiz, sayt papkasida `.venv` virtual muhiti **avtomatik** yaratiladi. Ushbu sahifadagi buyruqlarni o'sha muhit uchun ham ishlatasiz: `source ~/www/misol.uz/.venv/bin/activate`.
:::

## requirements.txt

Loyihangiz kutubxonalari ro'yxatini `requirements.txt` faylida saqlang:

```text
flask==3.1.3
waitress
requests
```

O'rnatish:

```bash
pip install -r requirements.txt
```

Hozirgi muhitdagi ro'yxatni faylga yozish:

```bash
pip freeze > requirements.txt
```

ISPmanager'dagi Python saytida `requirements.txt` ni paneldan ham o'rnatish mumkin: saytni tanlab, **Pip install** amalini bosing.

## Kompilyatsiya talab qiladigan paketlar

Serverda C kompilyatori yo'q, shuning uchun paketlar tayyor (wheel) ko'rinishda o'rnatiladi. Deyarli barcha mashhur paketlar (Django, Flask, FastAPI, aiogram, python-telegram-bot, NumPy, Pandas, Pillow, cryptography) shunday ishlaydi. Bir nechtasi uchun muqobil kerak:

| O'rnatilmaydi | O'rniga ishlating |
|---|---|
| `mysqlclient` | `PyMySQL` (Django uchun `pymysql.install_as_MySQLdb()`) |
| `psycopg2` | `psycopg2-binary` yoki `psycopg[binary]` |
| `uwsgi` | `waitress` yoki `gunicorn` |

:::tip
«error: command 'gcc' failed» yoki «Failed building wheel» xatosi chiqsa — paketning tayyor varianti yoki boshqa versiyasini tanlang. Yangi Python (3.13, 3.14) uchun ba'zi paketlarda hali wheel bo'lmasligi mumkin — unda 3.12 ni ishlating.
:::

## Foydali buyruqlar

| Buyruq | Nima qiladi |
|---|---|
| `pip list` | O'rnatilgan paketlar |
| `pip show django` | Paket versiyasi va joylashuvi |
| `pip install -U django` | Paketni yangilash |
| `pip uninstall django` | Paketni o'chirish |
| `pip cache purge` | Kesh fayllarni o'chirib, diskni bo'shatish |
| `deactivate` | Virtual muhitdan chiqish |
