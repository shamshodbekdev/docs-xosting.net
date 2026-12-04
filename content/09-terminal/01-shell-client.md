---
title: Shell-client (brauzerdagi terminal)
description: Hech qanday dastursiz, brauzerda terminal ochish va asosiy buyruqlar.
---
Shell-client — panel ichidagi terminal. SSH kalit sozlash shart emas: panelga kirdingizmi, terminal tayyor.

## Ochish

1. [Boshqaruv paneliga kiring](/boshlash/panelga-kirish/).
2. Chap menyuda **Shell-client** (Shell-клиент) ni tanlang.
3. Terminal uy papkangizda ochiladi: `/var/www/<login>/data`.

Python yoki Node.js saytida saytni tanlab **Shell client** amalini ham bosish mumkin.

## Muhit

Har bir hisob o'z izolyatsiyalangan muhitida ishlaydi. Tayyor vositalar:

| Vosita | Buyruq |
|---|---|
| Python 3.10 – 3.14 | `/opt/ispmanager/python3.12/bin/python3.12` ([qisqa buyruq qilish](/python/python-ornatish/)) |
| Node.js va npm | `node`, `npm` |
| PHP | `php` (8.0), saytdagi versiya: `/opt/alt/php84/usr/bin/php` |
| WordPress CLI | `wp` |
| Git | `git` |
| Bazalar | `mysql`, `mysqldump`, `psql`, `pg_dump` |
| Yuklab olish va arxivlar | `wget`, `curl`, `tar`, `zip`, `unzip` |
| Matn muharriri | `nano` |

## Asosiy buyruqlar

| Buyruq | Nima qiladi |
|---|---|
| `pwd` | Hozir qaysi papkadasiz |
| `ls -la` | Papkadagi fayllar (yashirinlari bilan) |
| `cd ~/www/misol.uz` | Sayt papkasiga o'tish |
| `nano fayl.txt` | Faylni tahrirlash (saqlash: Ctrl+O, chiqish: Ctrl+X) |
| `du -sh ~/www/*` | Saytlar qancha joy egallaydi |
| `tail -f fayl.log` | Logni jonli kuzatish (chiqish: Ctrl+C) |
| `git clone https://github.com/...` | Loyihani GitHub'dan olish |
| `unzip arxiv.zip` | ZIP arxivni ochish |

:::note
Terminalda ishga tushirilgan dasturlar sessiya tugaganda to'xtaydi. Doimiy dasturlar uchun: [Python sayt](/python/python-sayt/), [Telegram bot](/python/telegram-bot/), [Node.js](/nodejs/nodejs-ilova/). Jadval bo'yicha ishlaydigan skriptlar uchun: [cron](/terminal/cron/).
:::
