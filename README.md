# ProAcademy Run · Android 1.1

![ProAcademyRun logotipi](logo.png)

ProAcademy Run yurish va yugurish mashg‘ulotlarini GPS orqali yozadi. Ishtirokchi musobaqaga yozilishi, masofa va tempni kuzatishi, mashg‘ulot natijasini reytingga saqlashi mumkin.

[Android ilovasini yuklab olish](https://github.com/mitsuyat236-coder/proacademy-run-mobile/raw/refs/heads/main/ProAcademy-Run-1.1.apk) · [GPS filtri kodi](liveMotion.ts) · [Mobil interfeysning manba kodi](mobile-web-source.zip)

## Loyihaga qo‘shgan hissam

Men, Shohjahon Raimqulov, mavjud jamoaviy ilovani telefonda sinash uchun ikkita muammoni ko‘tardim. Musobaqaga yozilgandan keyin ishtirokchilar soni 0 bo‘lib turardi. Trekerni yoqqanda esa vaqt o‘tardi, lekin masofa, tezlik va temp yangilanmasdi. Mobil logotip variantini tanladim va trekerda tezlikni o‘qish qulayroq bo‘lishini so‘radim. Koddagi tuzatishlar, mobil paket va avtomatlashtirilgan sinovlarni Codex yordamida tayyorladik.

| Qism | Birga qilgan ishimiz | Koddagi joyi |
|---|---|---|
| Musobaqaga yozilish | Baza yozuvni tasdiqlagach BIB raqamini ko‘rsatdik va ro‘yxatni yangiladik. Qayta yozilganda mavjud BIB qaytariladi. | `src/app/page.tsx`, `handleConfirmBibRegistration` |
| GPS va tezlik | Koordinatalar orasidagi masofa va vaqt bo‘yicha tezlikni hisobladik. Aniqligi past nuqtalar, eski vaqt belgilari va keskin sakrashlar uchun filtr qo‘shdik. | `src/lib/liveMotion.ts` |
| Mobil treker | GPS holati, vaqt, masofa va tempni bitta ekranga joyladik. Oxirgi 60 soniyadagi tezlik grafigini qo‘shdik. | `src/app/page.tsx`, `src/app/globals.css` |
| Android va logotip | Tanlangan yuguruvchi va qalqon dizaynini telefon interfeysi hamda ilova ikonkasiga mosladik. Android uchun imzolangan 1.1 paketini yig‘dik. | `public/logo.png`, APK |

### Asl loyihadan olingan qismlar

Boshlang‘ich arxivda Next.js interfeysi, Supabase bilan ulanish, jamoalar, reyting, musobaqalar va Phoenix ball formulasi mavjud edi. Biz shu asosda ishladik. Arxivdagi Git tarixida boshlang‘ich commit `4a1ae1e`, manba repozitoriy esa `ergashevkamariddin8-crypto/proacademy-run` deb ko‘rsatilgan.

## Sinov natijalari

- 60 soniyalik GPS simulyatsiyasida 1,4 m/s yurish 5,04 km/soat, 3 m/s yugurish esa 10,8 km/soat chiqdi. Keskin sakragan koordinata masofaga qo‘shilmadi.
- Sinov bazasida bir ishtirokchi ikki marta yozilganda ishtirokchilar soni 1 bo‘lib qoldi.
- Avvalgi mobil sinovda mavjud ball formulasiga ko‘ra 2,001 km yugurish uchun 25 ball va 3,001 km yurish uchun 19 ball saqlandi.
- Android 1.1 paketining imzosi tekshirildi. Ochiq havoda haqiqiy telefon GPS’i bilan aniqlikni o‘lchash hali bajarilmagan.

## Ishga tushirish

Android 7 yoki yangiroq telefonda APK faylini o‘rnating. **GPS treker → START** tugmasini bosing va ilovadan foydalanayotganda aniq joylashuvga ruxsat bering.

Veb kodini ko‘rish uchun manba arxivini oching. Mahalliy ishga tushirish uchun mos Supabase loyihasini sozlang va `.env.local` fayliga `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` hamda server uchun `SUPABASE_SERVICE_ROLE_KEY` qiymatlarini kiriting. Loyiha papkasida `npm ci` va `npm run dev` buyruqlarini bajaring.
