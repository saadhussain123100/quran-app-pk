# Quran App — Fixes (2026-12-09)

Ustad, ye saari fixes kar di hain. Code GitHub par push nahi kiya — ye zip
tumhare repo mein khud daalna hoga (ya files replace karni hongi), phir
Vercel khud deploy kar dega.

## Deeni content
1. 99 Names: #56 Al-Hamid ki Arabic theek ki (الْحَمِيدُ). Poore 99 check
   kiye — #17, #43, #98 ki shadda wali spelling bhi standard ki.
2. Shifa wali duayein: Bukhari 5742 ki dua code mein mukammal thi, lekin
   faida (benefit) wali line kat jati thi (truncate) — ab poori dikhti hai.
   Page par medical disclaimer laga diya (Urdu + English): duayein rohani
   sukoon ke liye hain, ilaaj ka mutabadil nahi, doctor se rujoo karein.
3. Parah reader: Bismillah ab sirf wahan aati hai jahan surah shuru hoti
   hai. Parah 2 (Baqarah 142 se) par ab Bismillah nahi aayegi. Surah
   At-Tawba par pehle ki tarah nahi aati.
4. Surah Al-Faatiha ki ayat 1 (Bismillah) ab number, Urdu tarjuma aur
   Bookmark button ke sath aati hai, pehle ghayab thi.

## Toote hue features
5. Daily Quiz: jawab ke baad "Next Question" button aata hai, aakhir mein
   score (maslan 8/10) aur dobara khelne ka button. Quiz ab mukammal hota hai.
6. Bookmarks: sidebar mein naya "Bookmarks" page hai — saved ayat ki list,
   tap karne se seedha usi ayat par khulta hai, Remove button bhi hai.
   Bookmark lagane/hatane par neeche confirmation message (toast) aata hai.
7. Sajdah Index: har card par sajdah wali ayat ka number likha hai
   (maslan Al-A'raaf — Sajdah: Ayah 206), Read dabane se seedha usi ayat
   par scroll ho jata hai. Neeche note bhi hai: 14 sajdah (Hanafi gintee).
8. Settings save hoti hain: theme, Arabic font size aur audio speed
   reload ke baad bhi wahi rehti hain.
9. Search behtar: number se (36), Arabic naam se (الكهف), aur aam spelling
   se (Fatihah, Kahf, Yaseen) — sab chalta hai. Parah search mein
   "Parah 2" likhne se sirf Parah 2 aata hai, aur na mile to message aata hai.
10. Qibla: location na mile to sheher select karke Qibla ka angle mil jata
    hai (16 shehron ke coordinates laga diye hain), bearing degree mein
    dikhta hai, sheher badalna bhi mumkin hai.
11. "AI Islamic Assistant" ka naam badal kar "Islamic Q&A / سوال و جواب"
    kar diya, kyun ke ye tayyar topics se jawab deta hai. Do naye topics
    bhi jor diye: Islam ke paanch arkan, Wazu ka tareeqa (hawale ke sath).

## Design / istemal
12. RTL theek kiya: poori app ab LTR hai, Arabic/Urdu hisse RTL rehte hain.
    Sidebar mein "30 Parahs" aur "99 Names of Allah" sahi order mein
    aayenge, namaz ka waqt "05:44 AM" aayega, audio player seedha chalega.
13. Reader mein tarjume ka naam likha aata hai:
    "Urdu translation: Fateh Muhammad Jalandhari".
14. Copy button par "Copied ✓" aata hai. Tasbeeh ka circle 0 par khaali
    hota hai (pehle 25% bhara dikhta tha).
15. Namaz widget mein agli namaz highlight hoti hai aur countdown aata hai
    (maslan "Next: Isha — 07:08 PM, in 36m").
16. Install App: download shuru hone ka message aata hai; PWA prompt na
    mile to "Add to Home Screen" ki hidayat dikhti hai.

## Ek purana build error bhi theek kiya
17. `npm run build` pehle fail hota tha: /surah/[id], /parah/[id] aur
    /name/[id] pages ke liye generateStaticParams missing tha (static
    export ke liye zaroori hai). Teeno folders mein layout.js jor diya —
    ab build pass hota hai aur /surah/36 jaisay links bhi chalte hain.

## Test
- npm install: theek
- npm run build: PASS (251 pages)
- Local chala kar check: homepage 200, /surah/36 200, /parah/2 200

## Abhi baqi (agla step)
- Mobile par asal phone se layout check karna
- Dark mode, ayat search, ayat copy/share
- Makki/Madani gintee ka source likhna

---

# Naya Design + Features + Ramadan (2026-12-09, dusra hissa)

## Design / Responsive
- Dark mode: upar header mein chand (🌙) wala button, ya Settings se.
  Theme save rehta hai. Rang: gehra sabz (emerald) + sunehra (gold),
  halki cream background par.
- Mobile par neeche bottom navigation hai: Home, Surahs, Ramadan, Saved,
  More — bade touch button (48px), labels ke sath.
- Reader mobile par full-screen khulta hai. Cards ki fazool khaali jagah
  khatam ki (pehle har card chaukor/square hota tha).
- Loading par skeleton (dhundli patti) dikhti hai — namaz auqat aur
  surah list dono mein.

## SEO (Google par aane ke liye)
- Title/description behtar ki (Urdu + English keywords), OpenGraph/Twitter
  cards theek kiye (og-image mojood nahi thi, icon laga diya), canonical
  URL, robots, theme-color, manifest theek kiya.
- Sitemap se wo pages hataye jo mojood hi nahi thay (/surahs, /parahs
  waghera 404 dete thay). Ab sitemap mein sirf asal pages hain.
- Har surah/parah/name page ka apna title + description hai
  (maslan "Surah 36 — Read Online with Urdu Translation").
- 404 page ab styled hai, home ka link deta hai.
- Deep links: `/?surah=36&ayah=1`, `/?parah=2`, `/?tab=ramadan` —
  link kholne se seedha wahi surah/ayat khul jati hai. Surah/parah page
  par "Open in App Reader" button bhi hai.

## Naye features
- Har ayat par: Listen (us ayat ki tilawat), Copy, Share (WhatsApp waghera
  par bhejna), Bookmark. Reader mein Repeat on/off, font size A-/A+,
  aur "Ayah #" likh kar seedha us ayat par jump.
- Qari (reciter) choice Settings mein: Mishary Alafasy, Mahmoud Al-Husary,
  Abdul Basit. Save rehta hai.
- Khatam Tracker: 30 paron ki checklist, % progress, last-read se jaari
  rakhne ka link. Sidebar mein "Khatam Tracker".
- Daily Adhkar: subah/shaam ke masnoon azkar hawalon ke sath, har zikr
  ka tap counter (gintee).
- Zakat Calculator: cash, sona, chandi, karobari maal, qarz — nisab
  (87.48g sona / 612.36g chandi) ke hisaab se 2.5% zakat. Sath note hai
  ke mufti se tasdeeq karein.

## Ramadan section (sidebar + mobile bottom nav)
- Ramadan kab hai: Hijri calendar se hisaab hota hai, koi tareekh hardcode
  nahi ki. Ramadan se 30 din pehle dashboard par banner bhi aata hai.
- Sehri (Fajr) aur Iftar (Maghrib) ka live countdown, tumhare sheher ke
  auqat ke hisaab se.
- Ramadan Timetable: button dabane se 30 din ke Sehri/Iftar auqat
  (sheher dashboard ke Prayer Alarm se badlo).
- Roza Tracker: 30 din — rakha ✓ / chhoota (qaza gintee khud banti hai).
- Taraweeh counter: 8 ya 20 rakat, +2 button, raat ki checklist
  (Isha, Taraweeh, Witr, Dua).
- Laylatul Qadr ki taaq raatein (21, 23, 25, 27, 29) 🌙 se numayan.
- Ramadan duayein hawalon ke sath: iftar ki dua, rozay ki niyat ki
  wazahat, Laylatul Qadr ki dua.
- Hijri calendar ka mahina view bhi Ramadan section mein hai.
- Khatam plan (1 parah/din) aur Zakat calculator ke shortcut button.

## Deploy kaise karna hai (GitHub → Vercel)
Zip khol kar files apne repo `quran-app-pk` mein daalo, phir:
1. GitHub website par repo kholo → "Add file" → "Upload files" →
   zip ke andar wali saari files/folders drag kar do → Commit.
   YA computer par:
   ```
   git add .
   git commit -m "Fixes + dark mode + Ramadan section + SEO"
   git push
   ```
2. Push hote hi Vercel khud deploy kar dega (2-3 minute). Phir
   https://quran-app-pk.vercel.app khol kar check kar lo.
3. Android APK ke liye GitHub Actions wala build khud chalega
   (.github/workflows/build.yml pehle se hai).

## Test (dusra hissa)
- npm run build: PASS (251 pages)
- Local check: home, /surah/36, /parah/2, /name/56, sitemap, robots,
  manifest — sab 200. 404 page styled hai.
- Note: asal phone par layout aur Ramadan timetable ka data (internet
  se aata hai) tumhein deploy ke baad khud check karna hoga.

---

# Round 2 — Text Audit + 9.5 Features + Design (2026-12-09)

## A) Har lafz ka audit (zair/zabar samait)
Code mein likha hua har Arabic/Urdu deeni text check kiya:
99 Names (99), Namaz/Wazu ki duayein, mood wali ayat (4), rozana ahadees (7),
shifa ki ayat/duayein (7), subah/shaam azkar (12), Ramzan duayein (3),
Islamic Q&A ke tamam topics, quiz ke sawal, tasbeeh azkar, Bismillah, hero text.

Ghaltiyan mili aur theek ki:
1. Azkar mein "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ..." 10 martaba ke sath
   hawala Sahih Muslim (2691) likha tha — wo hadith 100 martaba ki hai.
   10 martaba subah/shaam ka hawala Jami at-Tirmidhi (3474) hai, theek kar diya.
2. Quiz ke 2 sawal kamzor (zaeef) riwayaton par thay ("Yaseen Quran ka dil",
   "Rahman Quran ki zeenat") — dono badal kar pakki maloomat walay sawal
   laga diye (Ayat al-Kursi Baqarah 255; Rahman mein dohraai gayi ayat 31 martaba).
3. Shifa walay page par "مجرب" aur "sab se muassar" jaisay daway naram kar
   diye — ab sirf Quran/حدیث se makhuz duayein likha hai, ilaaj ka dawa nahi.
4. About page par ghalat dawa tha ke tamam material kisi makhsoos maslak ki
   tasdeeq shuda hai — hata kar asal sources likh diye. Qari ka naam bhi
   theek kiya (Mishary Rashid Alafasy).
5. Namaz ke tareeqay par saaf likh diya ke ye Hanafi tareeqay ke mutabiq hai.
6. SEO mein jhooti rating (5 star, 100 ratings) lagi thi — hata di.
7. Baqi tamam Arabic texts (99 Names, duayein, azkar, ayat ke tukray)
   harf-ba-harf standard matn se milaye — durust paye gaye, koi tabdeeli nahi ki.
8. Quran ka Arabic matn aur Urdu tarjuma API se aata hai:
   quran-uthmani (Uthmani rasm) + ur.jalandhry (Fateh Muhammad Jalandhari),
   dono endpoints test kiye, sahi hain. Code matn ko kaatta/badaltanahi —
   sirf search ke liye aeraab hataye jate hain, display par asal matn rehta hai.

## B) Naye features (9.5 ki taraf)
1. English tarjuma (Saheeh International) — reader mein Urdu / English / Both
   ka selector, choice save rehti hai.
2. Har ayat par Tafsir button: Tafsir al-Muyassar (Arabic) + Tafsir Ibn Kathir
   Abridged (English, Quran.com se) + Word-by-Word (har lafz ka English matlab).
3. Verse Search: Urdu ya English tarjume mein lafz likh kar ayat dhoondein,
   result par tap karne se seedha usi ayat par reader khulta hai.
4. Mazeed qari: Abdurrahman as-Sudais, Maher al-Muaiqly, Minshawi, Ash-Shaatree
   (kul 7 qari). Sudais ki audio 192kbps par hai, wo bhi theek kar diya.
5. Footer: tamam sources ka credit + privacy note (data sirf phone mein save).

## C) Design + background pictures
1. Dashboard hero par masjid ki tasveer (subah ka manzar), Ramzan tab par
   chand/fanoos wali tasveer, reader aur Verse Search ke header par
   rehal par rakha Quran — teeno tasveerein app ke andar hain (public/images),
   kul size sirf ~140KB, text ke peeche halki parat hai taake parhna asaan rahe,
   dark mode mein bhi theek dikhti hain.
2. Reader ke header, cards aur spacing polish ki.

## Test
- npm run build PASS (251 pages). Local serve karke /, /surah/36,
  teeno tasveerein aur sitemap 200 check kiye.
- Tafsir, English tarjuma, verse search aur naye qariyon ki audio ke
  endpoints live test kiye — sab jawab de rahe hain.
- Push/deploy NAHI kiya — pehle report, phir tumhari marzi.

## Round 3 (alarm, notification, sections, qari, design)
- Alarm: ab 30 din ke har din ka asal namaz waqt Aladhan calendar se le kar schedule hota hai, waqt idhar-udhar nahi hoga. Internet na ho to aaj ke waqt par fallback hai.
- Browser notification: ab Quran App ka icon aur chhota title "🕌 Quran App — Namaz Time" aayega. Note: Chrome notification ke neeche chhoti si website ka naam (quran-app-pk.vercel.app) khud dikhata hai, ye browser ki cheez hai, code se nahi hat sakti. Notification par tap karne se app khul jayegi.
- Daily Quiz / Daily Ayat / Ahadees ke neeche Surah Baqarah aa jati thi — wo ghalti theek kar di, ab har section mein sirf usi ka content hai. Verse Search ke neeche surah list wala masla bhi theek hai.
- Qari: saaray 7 qari check kiye, har ek ki apni awaz chalti hai. Abdul Basit ki awaz per-ayah par nahi chalti thi (ghalat quality), wo theek kar di.
- RTL/LTR: Arabic/Urdu right-to-left, English/number/time left-to-right — dobara check kiya.
- Design premium: dashboard par greeting, Hijri + English date, quick action buttons (Continue, Tasbeeh, Qibla, Ramadan), cards par hover/tap effect, button dabane ka effect, bottom navigation ka active rang zyada saaf.
