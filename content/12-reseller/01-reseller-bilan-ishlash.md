---
title: Reseller bilan ishlash
description: Reseller tariflari, mijoz hisobini ochish, limitlar, mijozlarni boshqarish va o'z brendingizdagi panel.
---
Reseller — o'z mijozlaringizga hosting sotish uchun xizmat. Server, xavfsizlik, SSL va texnik ishlar bizda bo'ladi. Mijozlarni topish, narx belgilash va to'lov olish esa siz tomonda. Veb-studiya, frilanser va IT-kompaniyalar uchun qulay: mijoz saytini yasab berasiz va uni o'zingizning hostingingizga joylaysiz.

## Tariflar

{{resellers}}

- **Disk, saytlar, pochta va bazalar** barcha mijozlaringiz uchun jami. Masalan, Reseller Start'da 20 GB bor: bir mijozga 5 GB, boshqasiga 2 GB va hokazo berasiz.
- **CPU va RAM** har bir mijozga alohida ajratiladi (CloudLinux). Bitta mijozning sayti qancha yuklansa ham, boshqalarning saytlari sekinlashmaydi.
- Har bir mijozga bepul SSL sertifikat va NVMe disk beriladi. Fayllar soni (inode) chegarasi mijozga bergan diskingizga qarab qo'yiladi: har 1 GB uchun 10 000 ta fayl, kamida 30 000 ta.
- Yillik to'lovda 20% chegirma.

## Buyurtma berish

1. [my.xosting.net](https://my.xosting.net) da **Tariflar** bo'limini oching va yuqoridagi **Reseller** tugmasini bosing.
2. Tarifni tanlang. Reseller uchun domen so'ralmaydi: mijozlaringizning saytlari ularning o'z hisoblarida bo'ladi.
3. To'lovdan keyin reseller hisobingiz bir necha daqiqada ochiladi. Bu haqda email va Telegram orqali xabar keladi.

Reseller tariflari bepul sinov sifatida berilmaydi. Reseller tarifini faqat boshqa reseller tarifiga almashtirish mumkin. Oddiy hostingni resellerga (va aksincha) almashtirib bo'lmaydi.

## Panelga kirish

**Xizmatlarim** bo'limida reseller kartasidagi **Boshqaruv paneliga kirish** tugmasini bosing. ISPmanager paneli parolsiz ochiladi. Login va parol kerak bo'lsa, **Panel paroli** tugmasi yangi parol yaratadi (batafsil: [Boshqaruv paneliga kirish](/boshlash/panelga-kirish/)).

Reseller kartasida mijozlaringiz soni, ularga berilgan disk, saytlar, pochta qutilari va bazalar tarif limitlari bilan birga ko'rsatiladi.

## Mijoz qo'shish

1. Panelda **Foydalanuvchilar** bo'limini oching va **Yaratish** tugmasini bosing.
2. Mijoz uchun login va parol kiriting.
3. Limitlarni belgilang: disk (MB), saytlar, pochta qutilari, bazalar, FTP va cron soni, CPU va RAM. Panel tarifingizdan ortiq qiymatni qabul qilmaydi.
4. **Ok** tugmasini bosing. Mijoz hisobi darhol ishga tushadi.

Mijozingizga panel manzili `https://isp.xosting.net:1500`, login va parolni bering. U o'z paneliga kirib sayt, pochta va bazalarni o'zi boshqaradi. Boshqa mijozlaringizni yoki sizning hisobingizni ko'ra olmaydi.

:::tip
Har bir mijozga diskni kerakli miqdorda bering. Mijoz o'sib borsa, limitini panelda istalgan vaqt oshirasiz. Tarifingizdagi disk tugasa, kabinetdan kattaroq reseller tarifiga o'ting.
:::

## Mijozni boshqarish

Panelning **Foydalanuvchilar** bo'limida mijozni tanlab quyidagilarni qila olasiz:

- **Tahrirlash**: limitlarni oshirish yoki kamaytirish, parolni almashtirish.
- **To'xtatish / Faollashtirish**: masalan, mijoz to'lov qilmaganda. To'xtatilgan mijozning saytlari ochilmaydi, fayllari esa saqlanib qoladi.
- **Kirish**: mijoz paneliga uning nomidan kirish. Mijozning saytini sozlashga yordam berish uchun qulay.
- **O'chirish**: mijoz hisobi, saytlari, pochtasi va bazalari butunlay o'chadi.

:::warning
Reseller obunangiz to'xtatilsa (to'lov o'z vaqtida qilinmasa), barcha mijozlaringiz ham to'xtaydi. Obuna bekor qilinib muddati tugasa, mijozlar hisoblari ma'lumotlari bilan birga o'chiriladi. Shu sababli to'lovni vaqtida qiling: muddat yaqinlashganda email va Telegram orqali eslatma keladi.
:::

## O'z brendingizdagi panel

Mijozlaringiz panelga o'z domeningiz orqali, sizning logongiz va rangingiz bilan kiradi, masalan `https://panel.studio.uz:1500`. Kirish sahifasida xosting.net va ispmanager nomlari chiqmaydi.

1. **Xizmatlarim** bo'limidagi reseller kartasida **Brend paneli** tugmasini bosing.
2. **Panel manzili** ga o'zingizning subdomeningizni yozing, masalan `panel.studio.uz`.
3. **Kompaniya nomi** ni kiriting. U panel sarlavhasida va pastki qismida "Studio Hosting © 2026" ko'rinishida chiqadi.
4. Xohlasangiz, saytingiz manzili va asosiy rangni ham belgilang, so'ng **Panelni yaratish** tugmasini bosing.
5. Domeningizning DNS boshqaruvida A yozuvini qo'shing. Yozuv nomi `panel.studio.uz`, qiymati esa oynada ko'rsatilgan server IP manzili bo'ladi.
6. Logoni yuklang: PNG yoki JPEG, 256 KB gacha. Eni balandligidan kengroq logo yaxshi ko'rinadi (masalan 320×72). Logo bo'lmasa, uning o'rnida kompaniya nomi yoziladi.

DNS yangilangach (odatda 5–30 daqiqa) server o'zi bepul SSL sertifikat oladi va panelni sozlaydi. Holat oynada ko'rinib turadi: **Domen hali serverga ulanmagan** → **Sozlanmoqda** → **Panel tayyor**. Tayyor bo'lgach, manzilni mijozlaringizga bering. Ular o'z login va parollari bilan kiradi.

:::tip
Panel uchun alohida subdomen ishlating (`panel.`, `cp.`, `host.`). Saytingiz turgan asosiy domenni (`studio.uz`) panelga berib bo'lmaydi. `xosting.net` manzillari ham qabul qilinmaydi.
:::

Nom, rang yoki logoni istalgan vaqtda o'zgartirish mumkin: o'zgarish bir necha daqiqada panelda ko'rinadi. **Brend panelini o'chirish** manzil, logo va sertifikatni olib tashlaydi. Shundan keyin mijozlaringiz `isp.xosting.net` orqali kirishda davom etadi.

## Ko'p so'raladigan savollar

**Mijozlarim xosting.net nomini ko'radimi?** [O'z brendingizdagi panelni](#oz-brendingizdagi-panel) sozlasangiz, ko'rmaydi: mijoz panelga sizning domeningiz orqali, sizning logongiz bilan kiradi. Sozlanmagan bo'lsa, panel `isp.xosting.net` manzilida ochiladi. Saytlar har ikki holatda ham mijozning o'z domenida ishlaydi.

**Mijozlarimga yordamni kim beradi?** Mijoz bilan ishlash sizda. Server yoki panel bilan bog'liq muammo bo'lsa, bizning [yordam xizmatimizga](/yordam/yordamga-murojaat/) murojaat qiling. Reseller Biznes va undan yuqori tariflarda yordam ustuvor beriladi.

**Mijoz soni tarifdan oshib ketsa-chi?** Panel yangi mijoz yaratishga ruxsat bermaydi. Kabinetda **Tarifni o'zgartirish** orqali kattaroq reseller tarifiga o'ting: farq qolgan kunlarga qarab hisoblanadi va mavjud mijozlar o'z joyida qoladi.
