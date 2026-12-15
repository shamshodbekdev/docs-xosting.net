---
title: Telegram botni doimiy ishlatish
description: aiogram yoki python-telegram-bot botini 24/7 ishlatish — token xavfsizligi, PM2 orqali avtomatik qayta ishga tushirish va loglar.
---
Terminalda `python bot.py` bilan ishga tushirilgan bot terminal yopilishi bilan to'xtaydi. Bot doim ishlashi uchun uni ISPmanager'ning Python ishlov beruvchisi orqali ishga tushiring: PM2 uni kuzatib turadi, xato bilan to'xtasa yoki server qayta yuklansa, avtomatik qayta ishga tushiradi.

## 1. Bot uchun sayt yarating

Bot uchun alohida subdomen ishlatish qulay, masalan `bot.misol.uz` (yoki hostingingizning texnik manzili).

1. **Sites** (Сайты) → **Create site**.
2. Domen: `bot.misol.uz`. **Handler**: **Python**, versiya **3.12**.
3. **Path to server** (Путь к серверу): `bot.py`.
4. Saqlang.

## 2. Kutubxonalar

`requirements.txt`:

```text
aiogram
python-dotenv
```

**Pip install** ni bosing yoki terminalda:

```bash
cd ~/www/bot.misol.uz && source .venv/bin/activate && pip install -r requirements.txt
```

## 3. Tokenni .env fayliga yozing

Tokenni [@BotFather](https://t.me/BotFather) dan oling va **kodga emas**, `.env` fayliga yozing:

```bash
cd ~/www/bot.misol.uz
echo 'BOT_TOKEN=<TOKEN>' > .env
chmod 600 .env
```

`<TOKEN>` o'rniga haqiqiy tokeningizni qo'ying. `chmod 600` faylni faqat sizga o'qiladigan qiladi.

:::warning
Tokenni hech kimga ko'rsatmang, GitHub'ga yuklamang va skrinshotlarda qoldirmang. Token oshkor bo'lsa, @BotFather'da `/revoke` bilan darhol yangisini oling.
:::

## 4. bot.py (aiogram 3)

```python
import asyncio
import logging
import os

from aiogram import Bot, Dispatcher
from aiogram.filters import CommandStart
from aiogram.types import Message
from dotenv import load_dotenv

load_dotenv()  # .env faylidan BOT_TOKEN ni o'qiydi
dp = Dispatcher()


@dp.message(CommandStart())
async def start(message: Message) -> None:
    await message.answer(f"Salom, {message.from_user.full_name}! Bot xosting.net'da ishlayapti.")


@dp.message()
async def echo(message: Message) -> None:
    await message.send_copy(chat_id=message.chat.id)


async def main() -> None:
    bot = Bot(token=os.environ["BOT_TOKEN"])
    await dp.start_polling(bot)


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    asyncio.run(main())
```

Panelda **Restart (Python)** ni bosing va botga `/start` yozing.

## Bot ishlayaptimi?

```bash
ps -u "$USER" -o pid,etime,args | grep bot.py
tail -n 30 ~/.pm2/logs/bot.misol.uz-error.log
```

`python-telegram-bot` va aiogram o'z loglarini standart xato oqimiga yozadi, shuning uchun «Start polling» kabi xabarlar ham `-error.log` faylida bo'ladi.

| Logda | Ma'nosi |
|---|---|
| `Start polling` | Bot ishlayapti |
| `TelegramUnauthorizedError` / `Unauthorized` | Token noto'g'ri yoki bekor qilingan |
| `TelegramConflictError` / `Conflict` | Shu token bilan bot boshqa joyda (masalan, kompyuteringizda) ham ishlayapti — bittasini to'xtating |
| `ModuleNotFoundError` | Kutubxona o'rnatilmagan — **Pip install** |
| `KeyError: 'BOT_TOKEN'` | `.env` fayli yo'q yoki noto'g'ri papkada |

## Webhook bilan ishlatish

Polling hostingda yaxshi ishlaydi. Webhook kerak bo'lsa, botingizni [Flask](/python/flask/) yoki [FastAPI](/python/fastapi/) ilovasi qilib yozing, `https://bot.misol.uz/...` manzilini webhook sifatida o'rnating. Webhook'ni brauzerda tekshirish va sozlash uchun bepul vositamiz: [bot.xosting.net](https://bot.xosting.net).

## Resurslar

Bot tarifingizning CPU va xotira cheklovlari ichida ishlaydi. Oddiy bot uchun **Nano** yoki **Mini** tarifi yetarli. Ko'p foydalanuvchili yoki og'ir hisob-kitob qiladigan botlar uchun **Standard** yoki undan yuqori tarifni tanlang.
