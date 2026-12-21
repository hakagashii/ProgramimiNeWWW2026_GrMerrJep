# MerrJep – Gjej, Shit, Blej

Projekti përfundimtar për lëndën **Programimi në WWW 2026**.

## Tema dhe qëllimi

**Tema:** platformë e njoftimeve (blej/shit) për një biznes të vogël imagjinar, *MerrJep*.

**Qëllimi:** vizitori mund të shfletojë kategoritë dhe njoftimet më të fundit, të kërkojë njoftime sipas titullit,
t'i filtrojë sipas kategorisë, të ruajë njoftimet që i pëlqejnë dhe të na kontaktojë. Faqja ka edhe
hyrjen/regjistrimin, postimin e një njoftimi në katër hapa, faqen e punëve dhe profilin e shitësit (të gjitha si demonstrim).
Njoftimet, çmimet, shitësit dhe statistikat janë demonstruese.

## Autorët

| Studenti | Llogaria GitHub |
| --- | --- |
| Blearta Kodraliu | [@bleartakodraliu-pixel](https://github.com/bleartakodraliu-pixel) |
| Anduena Zogaj | [@anduenazogaj](https://github.com/anduenazogaj) |
| Haka Gashi | [@hakagashii](https://github.com/hakagashii) |

## Hapja e projektit

Projekti është ndërtuar vetëm me **HTML, CSS dhe JavaScript** – nuk ka nevojë për instalim apo server.

1. Shkarkoni repository-n (**Code → Download ZIP**) ose klononi atë:
   `git clone https://github.com/hakagashii/ProgramimiNeWWW2026_GrMerrJep.git`
2. Hapni skedarin **`index.html`** në shfletues (dy klikime mbi skedar).
3. Lëvizni mes faqeve me menynë lart: **Kryefaqja**, **Njoftimet**, **Punë**, **Kontakti**.

> Fonti *Inter* ngarkohet nga Google Fonts; pa internet faqja përdor fontin e sistemit dhe funksionon njësoj.

## Struktura

```text
ProgramimiNeWWW2026_GrMerrJep/
├── index.html       Ballina: hero me kërkim, kategoritë, njoftimet premium dhe të fundit
├── katalogu.html    Përmbajtja kryesore: 24 njoftime, kërkimi, filtrat dhe të ruajturat
├── kontakti.html    Kontakti: informacionet dhe formulari interaktiv
├── njoftimi.html    Faqja e një njoftimi (hapet me klikim mbi kartelë, p.sh. njoftimi.html?id=31)
├── profili.html     Profili i shitësit (p.sh. profili.html?id=auto-dardania)
├── pune.html        Vendet e punës: kërkimi, filtrat dhe aplikimi
├── posto.html       Postimi i një njoftimi në katër hapa
├── hyrja.html       Hyr / Regjistrohu
├── css/
│   └── style.css    Të gjitha stilet (Flexbox + Grid, media queries për telefon/tablet/desktop)
├── js/
│   ├── script.js    Tri funksionalitetet JavaScript (A, B, C)
│   ├── njoftimi.js  Të dhënat e njoftimeve dhe shfaqja e faqes së një njoftimi
│   ├── profili.js   Të dhënat e shitësve, skedat dhe vlerësimet
│   ├── pune.js      Filtrat, renditja dhe dritarja e aplikimit për punë
│   ├── posto.js     Hapat e postimit, fotot dhe parapamja
│   ├── hyrja.js     Skedat Hyr/Regjistrohu, kontrolli i formularëve dhe "Llogaria ime"
│   └── llogaria.js  Ruajtja në localStorage: llogaritë, njoftimet e postuara (ngarkohet në çdo faqe)
├── images/          Fotot e njoftimeve (shih "Burimet dhe licencat") dhe favicon-i
└── README.md
```

## Funksionalitetet JavaScript

Të gjitha janë te `js/script.js`; çdo funksion niset vetëm në faqen ku gjenden elementet e tij.

### A. Kërkimi dhe filtrimi – `setupSearch()` (katalogu.html)

- **Kërkim sipas titullit:** gjatë shkrimit (`input`) krahasohet teksti me titullin e secilës prej 24 kartelave.
  Funksioni `normalizeText()` i kthen të dyja në shkronja të vogla dhe heq ë/ç, që "biciklete" të gjejë "Biçikletë".
- **Filtrim sipas kategorisë:** butonat (Të gjitha, Elektronikë, Makina, ...) krahasojnë atributin `data-category` të kartelës.
  Kartela shfaqet vetëm kur përputhet edhe me tekstin edhe me kategorinë.
- Numri i rezultateve përditësohet; kur nuk ka rezultate shfaqet mesazhi **"Nuk u gjet asnjë njoftim"**.
- Butoni **"Shfaq të gjitha"** pastron kërkimin dhe kthen kategorinë "Të gjitha".
- Kërkimi nga header-i/ballina (`katalogu.html?q=...`) dhe linket e kategorive (`?kategoria=...`) lexohen me `URLSearchParams`.

### B. Formulari interaktiv – `setupContactForm()` (kontakti.html)

- Fushat: **Emri** (`text`), **Email** (`email`), **Tema** (`select`) dhe **Mesazhi** (`textarea`), me `label for`/`id`, `name` dhe `required`.
- Kontrollet shtesë përtej HTML-së:
  - emri duhet të ketë **të paktën 3 karaktere pas `trim()`**;
  - email-i duhet të ketë edhe domen me pikë (HTML-ja pranon edhe `ana@shkolla`);
  - tema duhet të zgjidhet;
  - mesazhi duhet të ketë **të paktën 10 karaktere pas `trim()`**.
- Për çdo gabim shfaqet mesazh i qartë poshtë fushës dhe fusha ngjyroset me të kuqe.
- Dërgimi real ndalohet me **`event.preventDefault()`**.
- Për të dhëna të sakta shfaqet përmbledhja e tyre dhe shënimi që **ky është vetëm demonstrim** – mesazhi nuk dërgohet me email
  dhe nuk ruhet në server.

### C. Lista e të preferuarave – `setupFavorites()` (katalogu.html)

- Butoni ♡ në çdo kartelë **shton** njoftimin në panelin "Të ruajturat"; klikimi i dytë (ose butoni **"Hiq"** në panel) e **heq**.
- **Numëruesi** përditësohet në panel dhe te zemra në header.
- Kur lista është bosh shfaqet mesazhi "Nuk keni ruajtur asnjë njoftim ende".
- Lista mbahet vetëm sa është faqja e hapur (pa `localStorage`).

### Faqja e njoftimit – `js/njoftimi.js` (njoftimi.html)

Klikimi mbi një kartelë hap `njoftimi.html?id=...`. Skripti lexon `id`-në me `URLSearchParams`, gjen njoftimin te objekti
`LISTINGS` dhe plotëson foton, çmimin (me zbritjen në %), detajet, përshkrimin dhe shitësin. Për një `id` të panjohur
shfaqet mesazhi "Njoftimi nuk u gjet". Butoni "Shiko profilin e shitësit" hap `profili.html?id=...`.

### Faqet e tjera shtesë

Këto faqe **janë shtesë** – tri funksionalitetet e vlerësuara janë A, B dhe C më lart.
Çdo formular ndalet me `preventDefault()` dhe asgjë nuk dërgohet në server. Të dhënat (llogaritë, njoftimet e postuara,
aplikimet, punët e ruajtura, vlerësimet dhe shitësit që ndiqen) ruhen në `localStorage` të shfletuesit, kështu që mbeten
edhe pas rifreskimit. Funksionet e përbashkëta për këtë janë te `js/llogaria.js`, që ngarkohet në çdo faqe.

- **hyrja.html – `js/hyrja.js` + `js/llogaria.js`:** skedat "Hyr" / "Regjistrohu", butoni "Shfaq" te fjalëkalimi, rregullat
  e fjalëkalimit që shënohen gjatë shkrimit dhe kontrolli i fushave (emri ≥ 3 karaktere, email-i, telefoni, fjalëkalimet e
  njëjta, kushtet, email-i që ekziston). Llogaritë ruhen në `localStorage` të shfletuesit, kështu që pas regjistrimit mund të
  hyni me to edhe pasi të rifreskoni faqen. Kur jeni të kyçur, header-i tregon inicialet tuaja dhe `hyrja.html` shfaq
  "Llogaria ime" me butonin "Dil". Llogaria e gatshme për provë: `demo@merrjep.com` / `Demo1234`.
  *Shënim:* kjo është ruajtje vetëm në shfletues, pa server – në një aplikacion të vërtetë fjalëkalimet ruhen të enkriptuara në server.
- **posto.html – `js/posto.js`:** postimi në katër hapa (kategoria → fotot dhe detajet → gjendja dhe çmimi → parapamja).
  Kërkon llogari (pa hyrje dërgon te `hyrja.html?kthehu=posto.html`). Çdo hap kontrollohet para se të kalohet te tjetri;
  fotot zvogëlohen me `<canvas>` që të zënë pak vend. Njoftimi i publikuar ruhet, hapet faqja e tij dhe shfaqet i pari te
  katalogu (me kërkim, filtër dhe ♡) dhe te "Shtuara së fundi" në ballinë. Pronari mund ta fshijë nga faqja e njoftimit.
- **pune.html – `js/pune.js`:** 16 vende pune me kërkim sipas titullit/kompanisë dhe qytetit, filtrat sipas llojit, industrisë
  dhe eksperiencës, renditja sipas pagës ose datës, ruajtja me ♡ dhe dritarja "Apliko" me kontroll të formularit.
  Aplikimet dhe punët e ruajtura mbeten pas rifreskimit; aplikimet shfaqen te "Llogaria ime".
- **profili.html – `js/profili.js`:** profili i shitësit me statistikat, butonin "Ndiq", njoftimet e tij dhe skedën e
  rishikimeve (mesatarja, shiritat sipas yjeve dhe formulari "Lini një vlerësim", vetëm për përdoruesit e kyçur).
  Vlerësimet e reja dhe "Ndiq" ruhen.

## Përshtatja (responsive) dhe aksesueshmëria

- Testuar në gjerësi **360 px** dhe **1000 px** pa lëvizje horizontale.
- Kartelat: 3 kolona në desktop të gjerë, 2 kolona në 1000 px dhe tablet, 1 kolonë në telefon të ngushtë.
- Menyja në telefon kalon në rresht të veçantë; fotot përshtaten me `max-width: 100%` dhe `object-fit`.
- Fokusi me tastin **Tab** shihet qartë (`:focus-visible` me kornizë të kuqe).

## Ndarja e punës

| Pjesa | Kush e punoi | Commit-et përkatëse |
| --- | --- | --- |
| index.html (ballina) dhe kartelat | Anduena Zogaj | `096820f`, `a770c79` |
| katalogu.html + funksionaliteti A (kërkimi/filtrimi) | Haka Gashi | `096820f` |
| kontakti.html + funksionaliteti B (formulari) | Blearta Kodraliu | `096820f` |
| Funksionaliteti C (të preferuarat) | Anduena Zogaj | `096820f` |
| Faqet njoftimi dhe profili | Blearta Kodraliu | `b9627eb`, `a770c79`, `5bec025` |
| Faqet hyrja, posto dhe punë | Haka Gashi | `a770c79`, `5bec025` |
| Produktet e reja në katalog dhe ballinë | Blearta Kodraliu | `cd83abc`, `943d63e` |
| css/style.css (pamja dhe responsive) | Punë e përbashkët | `096820f`, `b59ae41`, `a770c79` |
| README, testimi në 360/1000 px | Punë e përbashkët | `096820f`, `a770c79`, `5bec025` |


*Shënim:* Anduena Zogaj nuk ka laptop, prandaj kemi punuar bashkë në një kompjuter. Për këtë arsye commit-et e saj
shfaqen me llogarinë e Haka Gashit ose me të si bashkautore.


## Burimet dhe licencat

### Fotot

Fotot janë marrë nga [Wikimedia Commons](https://commons.wikimedia.org), janë zvogëluar në gjerësi 720 px dhe janë ruajtur si JPEG;
përndryshe nuk janë ndryshuar. Përdoren vetëm për të ilustruar njoftimet demo.

| Skedari | Foto origjinale | Autori | Licenca |
| --- | --- | --- | --- |
| `samsung-s24-ultra.jpg` | [Samsung Galaxy S24 (webtekno) 008.png](https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_S24_(webtekno)_008.png) | webtekno | CC BY 3.0 |
| `macbook-pro-14.jpg` | [A 2021 14-inch Silver MacBook Pro (cropped).jpg](https://commons.wikimedia.org/wiki/File:A_2021_14-inch_Silver_MacBook_Pro_(cropped).jpg) | Oops4321 | CC BY-SA 4.0 |
| `nintendo-switch-oled.jpg` | [Nintendo Switch OLED Model - 1.jpg](https://commons.wikimedia.org/wiki/File:Nintendo_Switch_OLED_Model_-_1.jpg) | Kyu3a | CC BY-SA 4.0 |
| `mercedes-c220.jpg` | [Mercedes-Benz C 220 BlueTEC Exclusive (W 205) – Frontansicht, 12. Juli 2014, Düsseldorf.jpg](https://commons.wikimedia.org/wiki/File:Mercedes-Benz_C_220_BlueTEC_Exclusive_(W_205)_%E2%80%93_Frontansicht,_12._Juli_2014,_D%C3%BCsseldorf.jpg) | M 93 | CC BY-SA 3.0 de |
| `vw-golf-7.jpg` | [Volkswagen Golf 2.0 TDI Bluemotion Mk7 Night Blue Metallic (3).jpg](https://commons.wikimedia.org/wiki/File:Volkswagen_Golf_2.0_TDI_Bluemotion_Mk7_Night_Blue_Metallic_(3).jpg) | Damian B Oh | CC BY-SA 4.0 |
| `apartament-tirane.jpg` | [Sittingroom-edit1.jpg](https://commons.wikimedia.org/wiki/File:Sittingroom-edit1.jpg) | Mruk20 (English Wikipedia), përpunuar nga DWaterson | CC BY-SA 3.0 |
| `garsoniere-qira.jpg` | [Studio apartment in Finland.jpg](https://commons.wikimedia.org/wiki/File:Studio_apartment_in_Finland.jpg) | Aaaatu | CC BY-SA 4.0 |
| `karrige-zyre.jpg` | [Buerostuhl (fcm).jpg](https://commons.wikimedia.org/wiki/File:Buerostuhl_(fcm).jpg) | Frank C. Müller, Baden-Baden | CC BY-SA 4.0 |
| `llambe-dyshemeje.jpg` | [Floor and table 2026-10-09 lamps.jpg](https://commons.wikimedia.org/wiki/File:Floor_and_table_2026-10-09_lamps.jpg) | P1898 | CC BY 4.0 |
| `nike-air-max-90.jpg` | [Air max 90.JPG](https://commons.wikimedia.org/wiki/File:Air_max_90.JPG) | Mr._Carter4 | Domen publik |
| `giant-talon.jpg` | [Mountain-bike-racing.jpg](https://commons.wikimedia.org/wiki/File:Mountain-bike-racing.jpg) | AndyArmstrong (ngarkuesi në Commons) | CC BY-SA 2.5 |
| `mace-britanike.jpg` | [Mystica from British Empire Cattery.jpg](https://commons.wikimedia.org/wiki/File:Mystica_from_British_Empire_Cattery.jpg) | BritishEmpire | CC BY-SA 3.0 |
| `samsung-a35.jpg` | [Samsung Galaxy A35 5G 2024 (1).jpg](https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_A35_5G_2024_(1).jpg) | Captainmorlypogi1959 | CC BY-SA 4.0 |
| `samsung-tab-s9.jpg` | [20230729 삼성 갤럭시 탭 S9.jpg](https://commons.wikimedia.org/wiki/File:20230729_%EC%82%BC%EC%84%B1_%EA%B0%A4%EB%9F%AD%EC%8B%9C_%ED%83%AD_S9.jpg) | Striker9498 | CC BY-SA 3.0 |
| `lenovo-thinkpad-t14.jpg` | [2019 ThinkPad T590 (15").png](https://commons.wikimedia.org/wiki/File:2019_ThinkPad_T590_(15%22).png) | ChrisRebb | CC BY-SA 4.0 |
| `audi-a4.jpg` | [Audi A4 (B9) (22174183931).jpg](https://commons.wikimedia.org/wiki/File:Audi_A4_(B9)_(22174183931).jpg) | Rutger van der Maar | CC BY 2.0 |
| `vespa-primavera.jpg` | [Vespa Prima 125b.jpg](https://commons.wikimedia.org/wiki/File:Vespa_Prima_125b.jpg) | Adrian Michael | Domen publik |
| `shtepi-prizren.jpg` | [Shtepia - panoramio.jpg](https://commons.wikimedia.org/wiki/File:Shtepia_-_panoramio.jpg) | arti007 | CC BY 3.0 |
| `rayban-aviator.jpg` | [RayBanAviator.jpg](https://commons.wikimedia.org/wiki/File:RayBanAviator.jpg) | Rich Niewiroski Jr. | CC BY 2.5 |
| `kitare-yamaha-f310.jpg` | [Acoustic guitars in store 20180625.jpg](https://commons.wikimedia.org/wiki/File:Acoustic_guitars_in_store_20180625.jpg) | Santeri Viinamäki | CC BY-SA 4.0 |
| `libra-frengjisht.jpg` | [Alliance francaise de Taiwan - Mediatheque methodes.JPG](https://commons.wikimedia.org/wiki/File:Alliance_francaise_de_Taiwan_-_Mediatheque_methodes.JPG) | Hervé Dematte | CC BY 3.0 |
| `lego-city-tren.jpg` | [LEGO 7897 City Passenger Train - 2006.jpg](https://commons.wikimedia.org/wiki/File:LEGO_7897_City_Passenger_Train_-_2006.jpg) | Josh Hallett from Winter Haven, FL, USA | CC BY 2.0 |
| `traktor-imt-539.jpg` | [IMT 539P 1.jpg](https://commons.wikimedia.org/wiki/File:IMT_539P_1.jpg) | Milijar | CC BY-SA 4.0 |
| `mesime-matematike.jpg` | [Tafel (Lehrmittel).jpg](https://commons.wikimedia.org/wiki/File:Tafel_(Lehrmittel).jpg) | Stefan-Xp | CC BY-SA 3.0 |
| `favicon.svg` | Krijuar nga grupi | – | – |

### Materiale dhe kod i përshtatur

- **Dizajni, ngjyrat dhe tekstet** janë bërë sipas një dizajni në Figma.
- **Ikonat SVG** (vija të thjeshta, "outline") janë vizatuar në stilin e ikonave [Lucide](https://lucide.dev) (licenca ISC).
- **Fonti Inter** – [Google Fonts](https://fonts.google.com/specimen/Inter), licenca SIL Open Font License 1.1.
- Dokumentacioni i përdorur: [MDN Web Docs](https://developer.mozilla.org) (`URLSearchParams`, `String.normalize`, `:focus-visible`).

## Deklarimi i përdorimit të AI-së

- **Mjeti:** Claude Code (Anthropic).
- **Ku është përdorur:** për asistim në shkrimin e kodit, `css/style.css`,
  `js/script.js` si dhe me kontrollu që projekti përmban të gjitha kërkesat e profesorit. 
- **Çfarë kemi verifikuar ose ndryshuar:** E kemi testuar faqen në gjerësi 360 px dhe 1000 px (pa lëvizje horizontale)
  dhe kemi provuar: kërkimin dhe filtrat e kategorive (edhe mesazhin kur s'ka rezultate), formularin e kontaktit me
  fusha bosh dhe të plotësuara, të preferuarat me ♡ (shtimin dhe heqjen), hapjen e njoftimeve me klikim,
  regjistrimin dhe hyrjen, si dhe menynë mes faqeve. Gjatë provave vumë re se teksti te kërkimi nuk shihej dhe se
  njoftimet nuk hapeshin, dhe e bëmë rregullimin e tyre.
