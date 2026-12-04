---
title: Flask ilovasi
description: Flask ilovasini waitress server bilan ISPmanager Python saytida ishga tushirish — tayyor kod.
---
## 1. Sayt va kutubxonalar

1. Python ishlov beruvchili [sayt yarating](/python/python-sayt/#sayt-yaratish) (**Path to server**: `server.py`).
2. Sayt papkasidagi `requirements.txt` ga yozing:

   ```text
   flask
   waitress
   ```

3. **Pip install** ni bosing yoki terminalda o'rnating:

   ```bash
   cd ~/www/misol.uz && source .venv/bin/activate && pip install -r requirements.txt
   ```

## 2. server.py

Sayt papkasidagi `server.py` ni quyidagiga almashtiring:

```python
import os

from flask import Flask
from waitress import serve

app = Flask(__name__)


@app.get("/")
def home():
    return "Salom, xosting.net! Flask ishlayapti."


if __name__ == "__main__":
    socket = os.environ.get("SOCKET")
    if socket:  # ISPmanager: "Socket" connection
        if os.path.exists(socket):
            os.remove(socket)
        serve(app, unix_socket=socket, unix_socket_perms="660")
    else:  # ISPmanager: "Port" connection
        serve(app, host=os.environ.get("INSTANCE_HOST", "127.0.0.1"), port=int(os.environ.get("PORT", "8000")))
```

## 3. Ishga tushirish

Panelda **Restart (Python)** ni bosing va saytni oching. «Salom, xosting.net! Flask ishlayapti.» yozuvi chiqadi.

:::tip Nima uchun waitress?
`app.run()` — faqat ishlab chiqish uchun server. `waitress` esa sof Python'da yozilgan, barqaror production server: bir vaqtda ko'p so'rovlarni boshqaradi va socket'ni qo'llab-quvvatlaydi.
:::

## Katta loyiha bo'lsa

Ilovangiz `app.py` da bo'lsa, `server.py` da shunchaki uni import qiling:

```python
from app import app
```
