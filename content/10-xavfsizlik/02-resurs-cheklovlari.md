---
title: Resurs cheklovlari
description: CPU, xotira, jarayonlar va disk tezligi cheklovlari, 508 xatosi va yuklamani kamaytirish.
---
Har bir hisob CloudLinux izolyatsiyasida ishlaydi va o'z tarifining resurslariga ega. Bu qo'shni hisoblar sizni, siz esa ularni sekinlashtira olmasligingizni kafolatlaydi.

| Tarif | CPU (100% = 1 yadro) | Operativ xotira | Jarayonlar | Bir vaqtdagi so'rovlar (EP) | Disk tezligi |
|---|---|---|---|---|---|
| Nano | 50% | 512 MB | 30 | 8 | 0,5 MB/s |
| Mini | 50% | 512 MB | 40 | 10 | 1 MB/s |
| Start | 75% | 768 MB | 50 | 10 | 1 MB/s |
| Plus | 100% | 1 GB | 75 | 15 | 1,5 MB/s |
| Standard | 100% | 1,25 GB | 90 | 20 | 2 MB/s |
| Smart | 125% | 1,5 GB | 100 | 20 | 2 MB/s |
| Expert | 150% | 2 GB | 125 | 25 | 3 MB/s |
| Max | 175% | 2,5 GB | 150 | 30 | 4 MB/s |
| Mega | 200% | 3 GB | 175 | 40 | 6 MB/s |
| Ultra | 250% | 4 GB | 200 | 50 | 8 MB/s |

:::note Jarayonlar soni va FFmpeg
«Jarayonlar» — bir vaqtda ishlaydigan jarayon va oqimlar (thread) soni. FFmpeg kabi dasturlar standart holatda har bir protsessor yadrosi uchun oqim ochadi va bu chegaraga urilishi mumkin. Ularga `-threads 2` yoki `-threads 4` parametrini bering.
:::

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
