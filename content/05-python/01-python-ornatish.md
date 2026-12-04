---
title: Python 3.11 / 3.12 ni terminalda ishlatish
description: Python allaqachon o'rnatilgan — uni Shell-client yoki SSH'da qadam-baqadam ishga tushirish, pip va virtual muhit.
---
Boshqa hostinglarda Python'ni manba kodidan kompilyatsiya qilish kerak bo'ladi (`wget`, `./configure`, `make` — 20–40 daqiqa). **xosting.net'da bunga hojat yo'q**: Python 3.10, 3.11, 3.12, 3.13 va 3.14 serverda tayyor turibdi va har bir hisobda ishlaydi.

| Versiya | To'liq yo'l |
|---|---|
| Python 3.10 | `/opt/ispmanager/python3.10/bin/python3.10` |
| Python 3.11 | `/opt/ispmanager/python3.11/bin/python3.11` |
| Python 3.12 | `/opt/ispmanager/python3.12/bin/python3.12` |
| Python 3.13 | `/opt/ispmanager/python3.13/bin/python3.13` |
| Python 3.14 | `/opt/ispmanager/python3.14/bin/python3.14` |

## Buyruqlar ketma-ketligi

Quyidagi buyruqlarni [Shell-client](/terminal/shell-client/) yoki [SSH](/terminal/ssh-ulanish/) ga birma-bir kiriting. Misolda Python 3.12; 3.11 kerak bo'lsa, `3.12` ni hamma joyda `3.11` ga almashtiring.

1. Python ishlayotganini tekshiring:

   ```bash
   /opt/ispmanager/python3.12/bin/python3.12 --version
   ```

   Natija: `Python 3.12.16` (yoki undan yangiroq).

2. Qisqa buyruqlar bilan ishlash uchun Python'ni `PATH` ga qo'shing (bir marta bajariladi):

   ```bash
   echo 'export PATH="/opt/ispmanager/python3.12/bin:$PATH"' >> ~/.bashrc
   echo 'alias python3=python3.12 pip3=pip3.12' >> ~/.bashrc
   source ~/.bashrc
   ```

3. Endi qisqa buyruqlar ishlaydi:

   ```bash
   python3 --version
   python3 -m pip --version
   ```

4. Loyihangiz uchun virtual muhit yarating:

   ```bash
   python3.12 -m venv ~/venv
   ```

5. Virtual muhitni yoqing:

   ```bash
   source ~/venv/bin/activate
   ```

   Satr boshida `(venv)` paydo bo'ladi. Endi `python` va `pip` aynan shu muhitga tegishli.

6. pip'ni yangilang:

   ```bash
   pip install --upgrade pip
   ```

7. Kerakli kutubxonalarni o'rnating, masalan:

   ```bash
   pip install requests aiogram
   ```

8. Hammasi to'g'riligini tekshiring:

   ```bash
   python --version
   pip --version
   pip list
   ```

:::tip Har safar terminalni ochganda
Virtual muhitni qayta yoqish uchun faqat `source ~/venv/bin/activate` yozing. O'chirish uchun — `deactivate`.
:::

## Nima uchun virtual muhit kerak

Server Python'i hamma uchun umumiy va faqat o'qish uchun: `pip install` ni virtual muhitsiz bajarsangiz, «Permission denied» xatosi chiqadi. Virtual muhit sizning uy papkangizda turadi, u yerga istalgan paketni o'rnatasiz va u boshqa loyihalaringizga xalaqit bermaydi. Batafsil: [Virtual muhit va pip](/python/virtual-muhit-va-pip/).

## Python'da sayt yoki bot ishga tushirmoqchimisiz?

Terminalda `python bot.py` bilan ishga tushirilgan dastur terminal yopilganda to'xtaydi. Doimiy ishlashi uchun uni ISPmanager orqali ishga tushiring — server qayta yuklansa ham, dastur xato bilan to'xtasa ham avtomatik qayta ishga tushadi:

- veb-sayt (Flask, Django, FastAPI): [Python sayt](/python/python-sayt/);
- Telegram bot: [Telegram botni doimiy ishlatish](/python/telegram-bot/).
