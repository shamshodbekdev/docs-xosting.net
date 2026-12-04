---
title: FastAPI ilovasi
description: FastAPI'ni uvicorn bilan ISPmanager Python saytida socket yoki portda ishga tushirish.
---
## 1. Kutubxonalar

[Python sayt yarating](/python/python-sayt/#sayt-yaratish), `requirements.txt` ga yozing va **Pip install** ni bosing:

```text
fastapi
uvicorn
```

## 2. server.py

```python
import os

import uvicorn
from fastapi import FastAPI

app = FastAPI()


@app.get("/")
def home():
    return {"xabar": "Salom, xosting.net! FastAPI ishlayapti."}


if __name__ == "__main__":
    options = {"proxy_headers": True, "forwarded_allow_ips": "*"}
    socket = os.environ.get("SOCKET")
    if socket:
        if os.path.exists(socket):
            os.remove(socket)
        uvicorn.run(app, uds=socket, **options)
    else:
        uvicorn.run(app, host=os.environ.get("INSTANCE_HOST", "127.0.0.1"), port=int(os.environ.get("PORT", "8000")), **options)
```

## 3. Tekshirish

**Restart (Python)** dan keyin saytingiz JSON qaytaradi, avtomatik hujjatlar esa `https://misol.uz/docs` manzilida.

:::tip
`proxy_headers` va `forwarded_allow_ips` sozlamalari ilovaga mijozning haqiqiy IP manzili va `https` sxemasini ko'rsatadi (nginx orqali kelgan so'rovlar uchun).
:::
