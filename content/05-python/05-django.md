---
title: Django loyihasi
description: Django'ni waitress va whitenoise bilan ishga tushirish, ALLOWED_HOSTS, statik fayllar, migratsiyalar va baza.
---
## 1. Kutubxonalar va loyiha

Python ishlov beruvchili [sayt yarating](/python/python-sayt/#sayt-yaratish), so'ng terminalda:

```bash
cd ~/www/misol.uz
source .venv/bin/activate
pip install django whitenoise waitress
django-admin startproject mysite .
```

Mavjud loyihangiz bo'lsa, uni sayt papkasiga yuklang va `pip install -r requirements.txt` qiling.

## 2. settings.py

`mysite/settings.py` da:

```python
DEBUG = False
ALLOWED_HOSTS = ["misol.uz", "www.misol.uz"]
CSRF_TRUSTED_ORIGINS = ["https://misol.uz", "https://www.misol.uz"]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "whitenoise.middleware.WhiteNoiseMiddleware",  # statik fayllar
    # ... qolganlari
]

STATIC_URL = "static/"
STATIC_ROOT = BASE_DIR / "staticfiles"
```

:::warning
`SECRET_KEY` ni kodda qoldirmang: uni `.env` fayliga yoki muhit o'zgaruvchisiga o'tkazing va `DEBUG = False` ekanini tekshiring.
:::

## 3. server.py

```python
import os
import sys
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(BASE_DIR))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings")

from django.core.wsgi import get_wsgi_application  # noqa: E402
from waitress import serve  # noqa: E402

application = get_wsgi_application()

if __name__ == "__main__":
    socket = os.environ.get("SOCKET")
    if socket:
        if os.path.exists(socket):
            os.remove(socket)
        serve(application, unix_socket=socket, unix_socket_perms="660")
    else:
        serve(application, host=os.environ.get("INSTANCE_HOST", "127.0.0.1"), port=int(os.environ.get("PORT", "8000")))
```

`mysite` ni loyihangiz nomiga almashtiring.

## 4. Statik fayllar, migratsiyalar, admin

```bash
python manage.py collectstatic --noinput
python manage.py migrate
python manage.py createsuperuser
```

Panelda **Restart (Python)** ni bosing. `https://misol.uz/admin/` ochiladi.

## MySQL yoki PostgreSQL bilan

[Baza yarating](/bazalar/mysql-baza/), so'ng:

**MySQL** (`pip install pymysql`), `mysite/__init__.py` ga:

```python
import pymysql

pymysql.install_as_MySQLdb()
```

`settings.py` da:

```python
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.mysql",
        "NAME": "BAZA_NOMI",
        "USER": "BAZA_FOYDALANUVCHISI",
        "PASSWORD": os.environ["DB_PASSWORD"],
        "HOST": "localhost",
        "PORT": "3306",
        "OPTIONS": {"charset": "utf8mb4"},
    }
}
```

**PostgreSQL** (`pip install "psycopg[binary]"`): `ENGINE` — `django.db.backends.postgresql`, `PORT` — `5432`.
