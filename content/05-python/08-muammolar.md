---
title: "Python: muammolar va yechimlar"
description: 502 xatosi, Permission denied, ModuleNotFoundError, gcc xatosi va boshqa ko'p uchraydigan muammolar.
---
## Sayt «502 Bad Gateway» ko'rsatyapti

Ilova ishga tushmagan yoki to'xtab qolgan.

1. Logni o'qing: `tail -n 50 ~/.pm2/logs/misol.uz-error.log`.
2. Ilova `SOCKET` yoki `PORT` muhit o'zgaruvchisidagi manzilni tinglayotganini tekshiring: [qanday manzilda tinglash kerak](/python/python-sayt/#ilova-qanday-manzilda-tinglashi-kerak).
3. Tuzatgach, **Restart (Python)** ni bosing.

## `python3: command not found`

Python'ni `PATH` ga qo'shing: [Python 3.11 / 3.12 ni terminalda ishlatish](/python/python-ornatish/). Yoki to'liq yo'lni yozing: `/opt/ispmanager/python3.12/bin/python3.12`.

## `pip install`: «Permission denied» yoki «externally-managed-environment»

Paketlarni umumiy Python'ga emas, virtual muhitga o'rnating:

```bash
python3.12 -m venv ~/venv
source ~/venv/bin/activate
pip install paket_nomi
```

## `ModuleNotFoundError: No module named ...`

Kutubxona ilova ishlayotgan muhitga o'rnatilmagan. Sayt uchun u `~/www/misol.uz/.venv`:

```bash
source ~/www/misol.uz/.venv/bin/activate
pip install paket_nomi
```

## «error: command 'gcc' failed» / «Failed building wheel»

Serverda C kompilyatori yo'q. Paketning tayyor variantini tanlang: [kompilyatsiya talab qiladigan paketlar](/python/virtual-muhit-va-pip/#kompilyatsiya-talab-qiladigan-paketlar).

## Dastur terminal yopilganda to'xtaydi

Terminalda ishga tushirilgan jarayonlar sessiya tugashi bilan to'xtatiladi. Doimiy ishlashi kerak bo'lgan dasturlarni ISPmanager orqali ishga tushiring: [Python sayt](/python/python-sayt/) yoki [Telegram bot](/python/telegram-bot/). Vaqti-vaqti bilan bajariladigan skriptlar uchun — [cron](/terminal/cron/).

## `MemoryError`, jarayon «Killed» yoki sayt sekin

Tarifingizning xotira yoki CPU chegarasiga yetdingiz. Hisobingiz yuklamasini kamaytiring yoki [tarifni oshiring](/tolovlar/tarifni-ozgartirish/). Batafsil: [Resurs cheklovlari](/xavfsizlik/resurs-cheklovlari/).

## Disk to'lib qoldi

pip keshi va eski loglarni tozalang:

```bash
pip cache purge
du -sh ~/.cache ~/.pm2/logs ~/www/* 2>/dev/null | sort -h
```
