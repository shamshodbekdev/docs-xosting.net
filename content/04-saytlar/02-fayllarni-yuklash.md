---
title: Fayllarni yuklash (fayl menejeri, FTP, SFTP)
description: Sayt fayllarini brauzer orqali, FTP yoki SFTP dasturi bilan yuklash.
---
## Fayl menejeri (eng oson)

1. Panelda **File manager** (Менеджер файлов) ni oching.
2. `www/misol.uz/` papkasiga o'ting.
3. **Upload** (Закачать) tugmasi bilan fayl yoki ZIP arxivni yuklang.
4. ZIP arxivni tanlab **Extract** (Извлечь) ni bosing.

:::tip Katta saytlar
Ko'p faylli saytni bitta ZIP arxiv qilib yuklab, panelda ochish yuzlab fayllarni alohida yuklashdan ancha tezroq.
:::

## FTP

FTP foydalanuvchisini **FTP users** (Пользователи FTP) bo'limida yarating yoki panel loginingizdan foydalaning.

| Sozlama | Qiymati |
|---|---|
| Server (host) | `isp.xosting.net` yoki domeningiz |
| Port | `21` |
| Shifrlash | **FTP over TLS (explicit)** — tavsiya etiladi |
| Rejim | Passiv (passive) |
| Login va parol | FTP foydalanuvchisi yoki [panel paroli](/boshlash/panelga-kirish/#login-va-parol-bilan-kirish) |

FileZilla'da: **Fayl → Saytlar menejeri → Yangi sayt**, protokol **FTP**, shifrlash **Aniq FTP over TLS talab qilinsin**.

## SFTP (SSH orqali, eng xavfsiz)

SFTP uchun SSH kalit kerak: [SSH orqali ulanish](/terminal/ssh-ulanish/). FileZilla'da protokol **SFTP**, port `22`, login — panel loginingiz, kalit fayli — shaxsiy kalitingiz.

## Ruxsatlar

Fayllar uchun `644`, papkalar uchun `755` ruxsatlari yetarli. `777` qo'ymang — bu xavfsiz emas va kerak ham emas: saytingiz o'z foydalanuvchingiz nomidan ishlaydi.
