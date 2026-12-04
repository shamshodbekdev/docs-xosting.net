---
title: Resurs cheklovlari
description: CPU, xotira, jarayonlar va disk tezligi cheklovlari, 508 xatosi va yuklamani kamaytirish.
---
Har bir hisob CloudLinux izolyatsiyasida ishlaydi va o'z tarifining resurslariga ega. Bu qo'shni hisoblar sizni, siz esa ularni sekinlashtira olmasligingizni kafolatlaydi.

| | Start | Business | Premium | Ultimate |
|---|---|---|---|---|
| CPU (100% = 1 yadro) | 75% | 125% | 175% | 250% |
| Operativ xotira | 768 MB | 1,5 GB | 2,5 GB | 4 GB |
| Jarayonlar | 50 | 100 | 150 | 200 |
| Bir vaqtdagi so'rovlar (EP) | 10 | 20 | 30 | 50 |
| Disk tezligi | 1 MB/s | 2 MB/s | 4 MB/s | 8 MB/s |

Disk, saytlar, pochta va bazalar soni — [tariflar jadvalida](/boshlash/tarif-va-buyurtma/#tariflar).

## Chegaraga yetganda nima bo'ladi

- **CPU:** sayt yoki skript sekinlashadi, lekin to'xtamaydi.
- **Xotira:** eng ko'p xotira olayotgan jarayon to'xtatiladi (`Killed`, `MemoryError`).
- **Bir vaqtdagi so'rovlar:** sayt «508 Resource Limit Reached» ko'rsatadi.

## Yuklamani kamaytirish

- WordPress'da kesh plaginini yoqing va keraksiz plaginlarni o'chiring.
- Og'ir cron vazifalarni kamroq ishga tushiring.
- Botlarda bir vaqtda juda ko'p so'rov yubormang, katta fayllarni xotiraga to'liq yuklamang.
- Qidiruv botlari va hujumlarni `robots.txt` va sayt himoya plaginlari bilan cheklang.

Doimiy chegaraga yetayotgan bo'lsangiz — [tarifni oshiring](/tolovlar/tarifni-ozgartirish/). Qaysi resurs tugayotganini bilish uchun [yordamga yozing](/yordam/yordamga-murojaat/), statistikani ko'rib beramiz.
