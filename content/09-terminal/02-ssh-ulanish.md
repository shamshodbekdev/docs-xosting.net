---
title: SSH orqali ulanish
description: SSH kalit yaratish, uni hostingga qo'shish, kompyuterdan ulanish, SFTP va SSH tunnel.
---
Xavfsizlik uchun serverda SSH'ga **faqat kalit bilan** kirish mumkin — parol bilan kirish o'chirilgan. Kalitni bir marta sozlaysiz.

## 1. Kompyuteringizda kalit yarating

Windows 10/11 (PowerShell), macOS yoki Linux terminalida:

```bash
ssh-keygen -t ed25519 -C "misol.uz"
```

Barcha savollarga Enter bosing (xohlasangiz kalitga parol qo'ying). Ikki fayl paydo bo'ladi:

- `~/.ssh/id_ed25519` — **shaxsiy kalit**, hech kimga bermang;
- `~/.ssh/id_ed25519.pub` — **ochiq kalit**, uni serverga qo'shasiz.

Ochiq kalitni ko'rish:

```bash
cat ~/.ssh/id_ed25519.pub
```

## 2. Ochiq kalitni hostingga qo'shing

Panelda [Shell-client](/terminal/shell-client/) ni oching va bajaring (`ssh-ed25519 AAAA...` o'rniga o'z ochiq kalitingizni to'liq qo'ying):

```bash
mkdir -p ~/.ssh && chmod 700 ~/.ssh
echo 'ssh-ed25519 AAAA... misol.uz' >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
```

## 3. Ulaning

```bash
ssh <login>@isp.xosting.net
```

`<login>` — panel loginingiz (masalan, `uxs11df0`). Birinchi ulanishda server kalitini tasdiqlash so'raladi — `yes` deb yozing.

:::tip Qisqa nom
Kompyuteringizdagi `~/.ssh/config` fayliga qo'shsangiz, keyin faqat `ssh xosting` yozasiz:

```text
Host xosting
    HostName isp.xosting.net
    User uxs11df0
    IdentityFile ~/.ssh/id_ed25519
```
:::

## SFTP (FileZilla, WinSCP)

| Sozlama | Qiymati |
|---|---|
| Protokol | SFTP |
| Host | `isp.xosting.net` |
| Port | `22` |
| Login | panel loginingiz |
| Kalit | `id_ed25519` (FileZilla PuTTY formatiga o'zi o'giradi) |

## MySQL ga SSH tunnel orqali ulanish

Kompyuteringizdagi dastur (DBeaver, MySQL Workbench) bazaga xavfsiz ulanishi uchun:

```bash
ssh -N -L 3307:127.0.0.1:3306 <login>@isp.xosting.net
```

So'ng dasturda host `127.0.0.1`, port `3307` va baza foydalanuvchisi ma'lumotlarini kiriting. DBeaver va Workbench'da «SSH» yorlig'idan ham shu sozlamani berish mumkin.

## Ulanib bo'lmayapti

| Xabar | Yechim |
|---|---|
| `Permission denied (publickey)` | Ochiq kalit `authorized_keys` ga to'liq (bitta qatorda) qo'shilganini va ruxsatlar `700`/`600` ekanini tekshiring |
| `Connection timed out` | Internet provayderingiz 22-portni yopmaganini tekshiring yoki Shell-client'dan foydalaning |
