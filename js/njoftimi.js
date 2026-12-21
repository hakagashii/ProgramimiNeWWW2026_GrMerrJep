/* =========================================================
   MerrJep – faqja e një njoftimi (njoftimi.html)
   Adresa ka formën njoftimi.html?id=31. JavaScript-i lexon id-në,
   gjen njoftimin te objekti LISTINGS (ose te njoftimet e postuara nga
   përdoruesit, js/llogaria.js) dhe plotëson faqen.
   ========================================================= */

// Të dhënat e 24 njoftimeve (të njëjtat si kartelat te katalogu.html)
const LISTINGS = {
  '31': {
    sellerId: 'teknomarket-prishtina',
    title: "Samsung Galaxy S24 Ultra 256GB, Titanium Gray",
    category: "elektronike",
    categoryName: "Elektronikë",
    image: "images/samsung-s24-ultra.jpg",
    alt: "Telefoni Samsung Galaxy S24 nga pas, me kamerat e tij",
    badge: "Premium",
    badgeColor: "premium",
    price: 1050,
    oldPrice: 1299,
    perMonth: false,
    negotiable: true,
    city: "Prishtinë",
    area: "Rruga B",
    time: "7 orë",
    views: 1290,
    rating: 4.9,
    ratingCount: 86,
    details: [["Marka", "Samsung"], ["Modeli", "Galaxy S24 Ultra"], ["Viti", "2024"], ["Ruajtja", "256 GB"], ["RAM", "12 GB"], ["Ngjyra", "Titanium Gray"], ["Ekrani", "6.8\" AMOLED"], ["Kamera", "200 MP"], ["Garancia", "2 vite"], ["Gjendja", "I Ri"]],
    description: ["Samsung Galaxy S24 Ultra i ri, i pahapur, me 256GB memorie dhe 12GB RAM. Ekran Dynamic AMOLED 6.8\" 120Hz, kamerë kryesore 200 MP me zoom optik 5x dhe S Pen i integruar. Përfshin funksionet Galaxy AI për përkthim dhe përmbledhje teksti.", "Faturë dhe garanci nga dyqani. Mund ta shihni produktin në dyqanin tonë në Prishtinë, Rruga B."],
    seller: "TeknoMarket Prishtina",
    sellerType: "Biznes"
  },
  '78': {
    sellerId: 'auto-dardania',
    title: "Mercedes-Benz C 220 d 2015, Avantgarde, automatik",
    category: "makina",
    categoryName: "Makina",
    image: "images/mercedes-c220.jpg",
    alt: "Mercedes-Benz C-Class i bardhë i parë nga përpara",
    badge: "Premium",
    badgeColor: "premium",
    price: 16500,
    oldPrice: 0,
    perMonth: false,
    negotiable: true,
    city: "Ferizaj",
    area: "Rruga e Prishtinës",
    time: "1 ditë",
    views: 2100,
    rating: 4.7,
    ratingCount: 8,
    details: [["Marka", "Mercedes-Benz"], ["Modeli", "C 220 d"], ["Viti", "2015"], ["Kilometrazha", "142.000 km"], ["Karburanti", "Naftë"], ["Kambio", "Automatik"], ["Fuqia", "170 kuaj"], ["Gjendja", "Shumë mirë"]],
    description: ["Mercedes C-Class W205 me paketë Avantgarde, navigacion, kamerë mbrapa dhe sedilje me ngrohje. Kilometrazh 142.000 km, të gjitha servisimet janë në libër.", "Për më shumë informacion na shkruani në mesazh ose na telefononi gjatë orarit të punës."],
    seller: "Auto Dardania",
    sellerType: "Biznes"
  },
  '55': {
    sellerId: 'istore-shkoder',
    title: "MacBook Pro 14\" M3, 16GB RAM, 512GB SSD",
    category: "elektronike",
    categoryName: "Elektronikë",
    image: "images/macbook-pro-14.jpg",
    alt: "Laptop MacBook Pro 14 inç ngjyrë argjendi, i hapur",
    badge: "Premium",
    badgeColor: "premium",
    price: 1750,
    oldPrice: 0,
    perMonth: false,
    negotiable: true,
    city: "Shkodër",
    area: "Qendër",
    time: "11 orë",
    views: 610,
    rating: 4.9,
    ratingCount: 24,
    details: [["Marka", "Apple"], ["Modeli", "MacBook Pro 14 M3"], ["Procesori", "Apple M3"], ["RAM", "16 GB"], ["Disku", "512 GB SSD"], ["Ekrani", "14.2\""], ["Garancia", "1 vit"], ["Gjendja", "I Ri"]],
    description: ["MacBook Pro me çipin M3 dhe ekran Liquid Retina XDR. Bateria zgjat deri në 22 orë. I ri, i pahapur, me garanci zyrtare Apple një vit.", "Faturë dhe garanci nga dyqani. Mund ta shihni produktin në dyqanin tonë në Shkodër, Qendër."],
    seller: "iStore Shkodër",
    sellerType: "Biznes"
  },
  '69': {
    sellerId: 'fatlinda-rexhepi',
    title: "Nintendo Switch OLED + 2 lojëra",
    category: "elektronike",
    categoryName: "Elektronikë",
    image: "images/nintendo-switch-oled.jpg",
    alt: "Konsola Nintendo Switch OLED me kontrollerët anash",
    badge: "",
    badgeColor: "",
    price: 280,
    oldPrice: 0,
    perMonth: false,
    negotiable: true,
    city: "Mitrovicë",
    area: "Qendër",
    time: "2 ditë",
    views: 330,
    rating: 4.7,
    ratingCount: 14,
    details: [["Marka", "Nintendo"], ["Modeli", "Switch OLED"], ["Ruajtja", "64 GB"], ["Lojërat", "2"], ["Ngjyra", "E bardhë"], ["Gjendja", "Shumë mirë"]],
    description: ["Konsola Switch OLED me ekran 7\" dhe dy lojëra: Mario Kart 8 Deluxe dhe Zelda: Breath of the Wild. Mund të luhet në televizor ose kudo në lëvizje.", "Takim në Mitrovicë ose dërgesë me postë me kosto të blerësit. Çmimi është i diskutueshëm."],
    seller: "Fatlinda Rexhepi",
    sellerType: "Shitës privat"
  },
  '77': {
    sellerId: 'auto-dardania',
    title: "Volkswagen Golf 7 1.6 TDI 2016, Highline",
    category: "makina",
    categoryName: "Makina",
    image: "images/vw-golf-7.jpg",
    alt: "Volkswagen Golf 7 ngjyrë blu e errët i parkuar",
    badge: "",
    badgeColor: "",
    price: 10900,
    oldPrice: 0,
    perMonth: false,
    negotiable: true,
    city: "Ferizaj",
    area: "Rruga e Prishtinës",
    time: "1 ditë",
    views: 1430,
    rating: 4.5,
    ratingCount: 6,
    details: [["Marka", "Volkswagen"], ["Modeli", "Golf 7"], ["Viti", "2016"], ["Kilometrazha", "168.000 km"], ["Karburanti", "Naftë"], ["Kambio", "Manuale"], ["Fuqia", "110 kuaj"], ["Gjendja", "Shumë mirë"]],
    description: ["Golf 7 me naftë, 1.6 TDI 110 kuaj, kambio manuale. Servisi i rregullt në Volkswagen, 168.000 km reale. Pa aksidente, me doganë të paguar dhe regjistrim deri në 2027.", "Dërgesa brenda 24–48 orëve në të gjithë vendin; pagesa edhe me kartë në dorëzim."],
    seller: "Auto Dardania",
    sellerType: "Biznes"
  },
  '89': {
    sellerId: 'prona-plus',
    title: "Apartament 2+1, 105 m², Tiranë, Komuna e Parisit",
    category: "prona",
    categoryName: "Prona",
    image: "images/apartament-tirane.jpg",
    alt: "Dhomë ndenjeje e ndriçuar me divan dhe dritare të mëdha",
    badge: "",
    badgeColor: "",
    price: 135000,
    oldPrice: 0,
    perMonth: false,
    negotiable: true,
    city: "Tiranë",
    area: "Komuna e Parisit",
    time: "2 ditë",
    views: 2240,
    rating: 4.6,
    ratingCount: 5,
    details: [["Modeli", "Apartament 2+1"], ["Sipërfaqja", "105 m²"], ["Dhoma", "2+1"], ["Kati", "5/9"], ["Ashensor", "Po"], ["Viti i ndërtimit", "2018"], ["Gjendja", "Shumë mirë"]],
    description: ["Apartament i ndriçuar në katin e pestë me ashensor, dy dhoma gjumi, sallon me kuzhinë dhe dy banjo. Ballkon i madh me pamje nga parku. Hipotekë e rregullt.", "Dërgesa brenda 24–48 orëve në të gjithë vendin; pagesa edhe me kartë në dorëzim."],
    seller: "Prona Plus",
    sellerType: "Biznes"
  },
  '94': {
    sellerId: 'prona-plus',
    title: "Garsonierë me qira 38 m², Prishtinë Qendër (çmimi mujor)",
    category: "prona",
    categoryName: "Prona",
    image: "images/garsoniere-qira.jpg",
    alt: "Garsonierë e vogël e mobiluar me krevat dhe kuzhinë",
    badge: "Si i Ri",
    badgeColor: "amber",
    price: 280,
    oldPrice: 0,
    perMonth: true,
    negotiable: true,
    city: "Prishtinë",
    area: "Qendër",
    time: "1 ditë",
    views: 980,
    rating: 4.3,
    ratingCount: 6,
    details: [["Modeli", "Garsonierë"], ["Sipërfaqja", "38 m²"], ["Pagesa", "Mujore"], ["E mobiluar", "Po"], ["Depozita", "1 muaj"], ["Gjendja", "Si i Ri"]],
    description: ["Garsonierë e mobiluar për student ose çift, me internet dhe ngrohje të përfshira në çmim. Depozita është një muaj dhe kontrata minimale gjashtë muaj.", "Faturë dhe garanci nga dyqani. Mund ta shihni produktin në dyqanin tonë në Prishtinë, Qendër."],
    seller: "Prona Plus",
    sellerType: "Biznes"
  },
  '106': {
    sellerId: 'mobileria-prizren',
    title: "Karrige zyre ergonomike me mbështetëse koke",
    category: "mobilje",
    categoryName: "Mobilje",
    image: "images/karrige-zyre.jpg",
    alt: "Karrige zyre e zezë ergonomike me rrota",
    badge: "I Ri",
    badgeColor: "green",
    price: 120,
    oldPrice: 0,
    perMonth: false,
    negotiable: true,
    city: "Prizren",
    area: "Qendër",
    time: "1 ditë",
    views: 260,
    rating: 4.6,
    ratingCount: 14,
    details: [["Modeli", "Karrige zyre"], ["Materiali", "Rrjetë dhe alumin"], ["Pesha maksimale", "130 kg"], ["Garancia", "1 vit"], ["Gjendja", "I Ri"]],
    description: ["Karrige me rrjetë që lejon ajrosje, mbështetëse për mesin dhe krahë të rregullueshëm. E përshtatshme për punë nga shtëpia tetë orë në ditë.", "Faturë dhe garanci nga dyqani. Mund ta shihni produktin në dyqanin tonë në Prizren, Qendër."],
    seller: "Mobileria Prizren",
    sellerType: "Biznes"
  },
  '112': {
    sellerId: 'mobileria-prizren',
    title: "Llambë dyshemeje me dritë të ngrohtë, stil skandinav",
    category: "mobilje",
    categoryName: "Mobilje",
    image: "images/llambe-dyshemeje.jpg",
    alt: "Llambë dyshemeje dhe llambë tavoline të ndezura",
    badge: "I Ri",
    badgeColor: "green",
    price: 35,
    oldPrice: 0,
    perMonth: false,
    negotiable: false,
    city: "Prizren",
    area: "Qendër",
    time: "6 ditë",
    views: 90,
    rating: 4.3,
    ratingCount: 7,
    details: [["Modeli", "Llambë dyshemeje"], ["Lartësia", "150 cm"], ["Materiali", "Dru dhe pëlhurë"], ["Gjendja", "I Ri"]],
    description: ["Llambë me këmbë druri dhe abazhur pëlhure, lartësia 150 cm. Krijon atmosferë të ngrohtë në sallon apo dhomë gjumi.", "Faturë dhe garanci nga dyqani. Mund ta shihni produktin në dyqanin tonë në Prizren, Qendër."],
    seller: "Mobileria Prizren",
    sellerType: "Biznes"
  },
  '99': {
    sellerId: 'sport-zone-shkup',
    title: "Nike Air Max 90, të bardha, numri 43",
    category: "veshje",
    categoryName: "Veshje",
    image: "images/nike-air-max-90.jpg",
    alt: "Atlete Nike Air Max 90 të bardha",
    badge: "Si i Ri",
    badgeColor: "amber",
    price: 85,
    oldPrice: 0,
    perMonth: false,
    negotiable: true,
    city: "Shkup",
    area: "Qendër",
    time: "2 ditë",
    views: 250,
    rating: 4.7,
    ratingCount: 18,
    details: [["Marka", "Nike"], ["Modeli", "Air Max 90"], ["Numri", "43"], ["Ngjyra", "E bardhë"], ["Gjendja", "Si i Ri"]],
    description: ["Atlete origjinale Nike Air Max 90, të veshura vetëm dy herë. Shumë komode për ecje të gjata. Vijnë me kutinë origjinale.", "Për më shumë informacion na shkruani në mesazh ose na telefononi gjatë orarit të punës."],
    seller: "Sport Zone Shkup",
    sellerType: "Biznes"
  },
  '114': {
    sellerId: 'sport-zone-shkup',
    title: "Biçikletë mali Giant Talon 3, rrota 29\"",
    category: "sport",
    categoryName: "Sport & Hobi",
    image: "images/giant-talon.jpg",
    alt: "Çiklist me biçikletë mali në një shteg malor",
    badge: "",
    badgeColor: "",
    price: 450,
    oldPrice: 0,
    perMonth: false,
    negotiable: true,
    city: "Shkup",
    area: "Qendër",
    time: "2 ditë",
    views: 290,
    rating: 4.6,
    ratingCount: 9,
    details: [["Marka", "Giant"], ["Modeli", "Talon 3"], ["Masa e kornizës", "M"], ["Rrotat", "29\""], ["Frenat", "Disk hidraulik"], ["Gjendja", "Shumë mirë"]],
    description: ["Biçikletë mali me kornizë alumini (masa M), frena hidraulike me disk dhe amortizator përpara. E servisuar para dy javësh.", "Për më shumë informacion na shkruani në mesazh ose na telefononi gjatë orarit të punës."],
    seller: "Sport Zone Shkup",
    sellerType: "Biznes"
  },
  '128': {
    sellerId: 'fatlinda-rexhepi',
    title: "Mace britanike me qime të shkurtra, 4 muajshe",
    category: "kafshe",
    categoryName: "Kafshë",
    image: "images/mace-britanike.jpg",
    alt: "Mace britanike gri me sy portokalli",
    badge: "",
    badgeColor: "",
    price: 200,
    oldPrice: 0,
    perMonth: false,
    negotiable: true,
    city: "Mitrovicë",
    area: "Qendër",
    time: "3 ditë",
    views: 300,
    rating: 4.6,
    ratingCount: 4,
    details: [["Modeli", "British Shorthair"], ["Mosha", "4 muaj"], ["Vaksinat", "Po"]],
    description: ["Mace e qetë dhe e dashur, e mësuar me tualetin dhe ushqimin e thatë. E vaksinuar dhe e trajtuar kundër parazitëve.", "Për pyetje më shkruani në mesazh. Çmimi është i diskutueshëm."],
    seller: "Fatlinda Rexhepi",
    sellerType: "Shitës privat"
  },
  '36': {
    sellerId: 'teknomarket-prishtina',
    title: "Telefon Samsung Galaxy A35 5G 256GB, me garanci",
    category: "elektronike",
    categoryName: "Elektronikë",
    image: "images/samsung-a35.jpg",
    alt: "Telefoni Samsung Galaxy A35 5G i ekspozuar në dyqan",
    badge: "I Ri",
    badgeColor: "green",
    price: 290,
    oldPrice: 329,
    perMonth: false,
    negotiable: true,
    city: "Prishtinë",
    area: "Rruga B",
    time: "10 orë",
    views: 205,
    rating: 4.3,
    ratingCount: 17,
    details: [["Marka", "Samsung"], ["Modeli", "Galaxy A35"], ["Ruajtja", "256 GB"], ["RAM", "8 GB"], ["Bateria", "5000 mAh"], ["Garancia", "2 vite"], ["Gjendja", "I Ri"]],
    description: ["Model i vitit 2024 me kamerë 50 MP me stabilizim optik dhe bateri 5000 mAh. Ideal për përdorim të përditshëm, me përditësime sistemi të garantuara për katër vite.", "Për më shumë informacion na shkruani në mesazh ose na telefononi gjatë orarit të punës."],
    seller: "TeknoMarket Prishtina",
    sellerType: "Biznes"
  },
  '47': {
    sellerId: 'teknomarket-prishtina',
    title: "Tablet Samsung Galaxy Tab S9 128GB me S Pen",
    category: "elektronike",
    categoryName: "Elektronikë",
    image: "images/samsung-tab-s9.jpg",
    alt: "Tableti Samsung Galaxy Tab S9 me stilolapsin S Pen",
    badge: "Premium",
    badgeColor: "premium",
    price: 650,
    oldPrice: 799,
    perMonth: false,
    negotiable: true,
    city: "Prishtinë",
    area: "Rruga B",
    time: "8 orë",
    views: 410,
    rating: 4.8,
    ratingCount: 31,
    details: [["Marka", "Samsung"], ["Modeli", "Galaxy Tab S9"], ["Ruajtja", "128 GB"], ["RAM", "8 GB"], ["Ekrani", "11\""], ["Garancia", "2 vite"], ["Gjendja", "I Ri"]],
    description: ["Tablet premium me ekran Dynamic AMOLED 11\" dhe S Pen në paketë. Rezistent ndaj ujit IP68, perfekt për shënime, vizatim dhe filma.", "Dërgesa brenda 24–48 orëve në të gjithë vendin; pagesa edhe me kartë në dorëzim."],
    seller: "TeknoMarket Prishtina",
    sellerType: "Biznes"
  },
  '52': {
    sellerId: 'techstore-tirana',
    title: "Laptop Lenovo ThinkPad T14 Gen 2, Ryzen 7, 16GB RAM",
    category: "elektronike",
    categoryName: "Elektronikë",
    image: "images/lenovo-thinkpad-t14.jpg",
    alt: "Laptop i zi Lenovo ThinkPad i hapur mbi tavolinë",
    badge: "",
    badgeColor: "",
    price: 620,
    oldPrice: 0,
    perMonth: false,
    negotiable: true,
    city: "Tiranë",
    area: "Rruga e Durrësit",
    time: "2 ditë",
    views: 260,
    rating: 4.5,
    ratingCount: 21,
    details: [["Marka", "Lenovo"], ["Modeli", "ThinkPad T14"], ["Procesori", "AMD Ryzen 7 PRO 5850U"], ["RAM", "16 GB"], ["Disku", "512 GB SSD"], ["Garancia", "6 muaj"], ["Gjendja", "Shumë mirë"]],
    description: ["Laptop biznesi shumë i qëndrueshëm, me tastierë të shkëlqyer dhe lexues gishtash. Vjen nga leasing korporate, i kontrolluar dhe i pastruar plotësisht.", "Faturë dhe garanci nga dyqani. Mund ta shihni produktin në dyqanin tonë në Tiranë, Rruga e Durrësit."],
    seller: "TechStore Tirana",
    sellerType: "Biznes"
  },
  '79': {
    sellerId: 'besnik-hoti',
    title: "Audi A4 2.0 TDI 2017, S line",
    category: "makina",
    categoryName: "Makina",
    image: "images/audi-a4.jpg",
    alt: "Audi A4 ngjyrë argjendi në një sallon veturash",
    badge: "Premium",
    badgeColor: "premium",
    price: 17900,
    oldPrice: 0,
    perMonth: false,
    negotiable: true,
    city: "Gjakovë",
    area: "Çarshia e Madhe",
    time: "4 ditë",
    views: 1650,
    rating: 4.6,
    ratingCount: 5,
    details: [["Marka", "Audi"], ["Modeli", "A4 B9"], ["Viti", "2017"], ["Kilometrazha", "128.000 km"], ["Karburanti", "Naftë"], ["Kambio", "Automatik"], ["Fuqia", "150 kuaj"], ["Gjendja", "Shumë mirë"]],
    description: ["Audi A4 B9 me paketë S line, drita LED Matrix dhe Virtual Cockpit. Ka 128.000 km dhe gomat e dimrit përfshihen në çmim.", "Mund ta shihni në Gjakovë (Çarshia e Madhe). Çmimi është i diskutueshëm."],
    seller: "Besnik Hoti",
    sellerType: "Shitës privat"
  },
  '85': {
    sellerId: 'klea-dervishi',
    title: "Vespa Primavera 125, skuter për qytet",
    category: "makina",
    categoryName: "Makina",
    image: "images/vespa-primavera.jpg",
    alt: "Skuter Vespa Primavera i kuq me kuti mbrapa",
    badge: "Si i Ri",
    badgeColor: "amber",
    price: 2900,
    oldPrice: 0,
    perMonth: false,
    negotiable: true,
    city: "Vlorë",
    area: "Lungomare",
    time: "6 ditë",
    views: 410,
    rating: 4.6,
    ratingCount: 4,
    details: [["Marka", "Vespa"], ["Modeli", "Primavera 125"], ["Viti", "2021"], ["Kilometrazha", "3.200 km"], ["Motori", "125 cc"], ["Gjendja", "Si i Ri"]],
    description: ["Skuter italian me stil klasik, vetëm 3.200 km. Konsum shumë i ulët dhe i lehtë për t'u parkuar në qendër të qytetit.", "Mund ta shihni në Vlorë (Lungomare). Çmimi është i diskutueshëm."],
    seller: "Klea Dervishi",
    sellerType: "Shitës privat"
  },
  '91': {
    sellerId: 'prona-plus',
    title: "Shtëpi 3 kate me oborr, 220 m², Prizren",
    category: "prona",
    categoryName: "Prona",
    image: "images/shtepi-prizren.jpg",
    alt: "Shtëpi trekatëshe e verdhë me ballkone dhe oborr",
    badge: "Premium",
    badgeColor: "premium",
    price: 145000,
    oldPrice: 0,
    perMonth: false,
    negotiable: true,
    city: "Prizren",
    area: "Ortakoll",
    time: "5 ditë",
    views: 1700,
    rating: 4.5,
    ratingCount: 4,
    details: [["Modeli", "Shtëpi"], ["Sipërfaqja", "220 m²"], ["Oborri", "4 ari"], ["Katet", "3"], ["Dhoma", "5"], ["Gjendja", "Shumë mirë"]],
    description: ["Shtëpi familjare në tri kate me oborr 4 ari, garazh dhe pemë frutore. Ndodhet në një lagje të qetë, pesë minuta nga qendra historike.", "Për vizitë na shkruani në mesazh ose na telefononi gjatë orarit të punës."],
    seller: "Prona Plus",
    sellerType: "Biznes"
  },
  '102': {
    sellerId: 'klea-dervishi',
    title: "Syze dielli Ray-Ban Aviator, origjinale",
    category: "veshje",
    categoryName: "Veshje",
    image: "images/rayban-aviator.jpg",
    alt: "Syze dielli Ray-Ban Aviator me xhama të errët",
    badge: "Si i Ri",
    badgeColor: "amber",
    price: 85,
    oldPrice: 0,
    perMonth: false,
    negotiable: true,
    city: "Vlorë",
    area: "Lungomare",
    time: "4 ditë",
    views: 175,
    rating: 4.5,
    ratingCount: 9,
    details: [["Marka", "Ray-Ban"], ["Modeli", "Aviator RB3025"], ["Xhamat", "Polarizues, të gjelbër"], ["Korniza", "Metal, ngjyrë hiri"], ["Gjendja", "Si i Ri"]],
    description: ["Syze klasike Aviator me xhama polarizues të gjelbër dhe kornizë metalike ngjyrë hiri. Vijnë me këllëfin dhe pastruesen origjinale.", "Takim në Vlorë ose dërgesë me postë me kosto të blerësit. Çmimi është i diskutueshëm."],
    seller: "Klea Dervishi",
    sellerType: "Shitës privat"
  },
  '120': {
    sellerId: 'besnik-hoti',
    title: "Kitarë akustike Yamaha F310 + çantë",
    category: "sport",
    categoryName: "Sport & Hobi",
    image: "images/kitare-yamaha-f310.jpg",
    alt: "Kitarë akustike të varura në një dyqan muzike",
    badge: "",
    badgeColor: "",
    price: 110,
    oldPrice: 0,
    perMonth: false,
    negotiable: true,
    city: "Gjakovë",
    area: "Çarshia e Madhe",
    time: "3 ditë",
    views: 180,
    rating: 4.7,
    ratingCount: 13,
    details: [["Marka", "Yamaha"], ["Modeli", "F310"], ["Lloji", "Akustike"], ["Telat", "Metalike, të reja"], ["Gjendja", "Shumë mirë"]],
    description: ["Kitarë ideale për fillestarë, me zë të pastër dhe tela të ndërruara së fundmi. Përfshihen çanta, kapoja dhe akorduesi.", "Takim në Gjakovë ose dërgesë me postë me kosto të blerësit. Çmimi është i diskutueshëm."],
    seller: "Besnik Hoti",
    sellerType: "Shitës privat"
  },
  '125': {
    sellerId: 'libraria-shkronja',
    title: "Libra për mësimin e frëngjishtes, 15 copë (metoda dhe gramatika)",
    category: "libra",
    categoryName: "Libra & Arsim",
    image: "images/libra-frengjisht.jpg",
    alt: "Libra shumëngjyrësh për mësimin e gjuhës në raft",
    badge: "",
    badgeColor: "",
    price: 60,
    oldPrice: 0,
    perMonth: false,
    negotiable: true,
    city: "Tiranë",
    area: "Rruga e Kavajës",
    time: "5 ditë",
    views: 105,
    rating: 4.6,
    ratingCount: 8,
    details: [["Modeli", "Libra frëngjisht"], ["Libra", "15"], ["Gjuha", "Frëngjisht"], ["Nivelet", "A1–B2"], ["Gjendja", "Shumë mirë"]],
    description: ["Koleksion me 15 libra për mësimin e frëngjishtes nga niveli A1 deri në B2: metoda mësimi, gramatika, libra konjugimi dhe ushtrime. Shumë të dobishëm për kurse ose për mësim individual.", "Dërgesa brenda 24–48 orëve në të gjithë vendin; pagesa edhe me kartë në dorëzim."],
    seller: "Libraria Shkronja",
    sellerType: "Biznes"
  },
  '133': {
    sellerId: 'libraria-shkronja',
    title: "LEGO City tren pasagjerësh (7897) me shina",
    category: "femije",
    categoryName: "Fëmijë",
    image: "images/lego-city-tren.jpg",
    alt: "Tren LEGO City i bardhë me vijë të kuqe mbi shina",
    badge: "",
    badgeColor: "",
    price: 75,
    oldPrice: 0,
    perMonth: false,
    negotiable: true,
    city: "Tiranë",
    area: "Rruga e Kavajës",
    time: "2 ditë",
    views: 170,
    rating: 4.8,
    ratingCount: 9,
    details: [["Marka", "LEGO"], ["Modeli", "City 7897"], ["Pjesë", "1162"], ["Mosha", "6+"], ["Gjendja", "Shumë mirë"]],
    description: ["Set i plotë me lokomotivë me bateri, dy vagona, shina dhe stacion. Përfshihen telekomanda dhe udhëzimet. Për fëmijë 6+ vjeç.", "Faturë dhe garanci nga dyqani. Mund ta shihni produktin në dyqanin tonë në Tiranë, Rruga e Kavajës."],
    seller: "Libraria Shkronja",
    sellerType: "Biznes"
  },
  '137': {
    sellerId: 'agro-dukagjini',
    title: "Traktor IMT 539, i rregulluar, me plug",
    category: "bujqesi",
    categoryName: "Bujqësi",
    image: "images/traktor-imt-539.jpg",
    alt: "Traktor IMT 539 i kuq në një fushë me male prapa",
    badge: "",
    badgeColor: "",
    price: 6500,
    oldPrice: 0,
    perMonth: false,
    negotiable: true,
    city: "Pejë",
    area: "Rruga e Deçanit",
    time: "4 ditë",
    views: 720,
    rating: 4.3,
    ratingCount: 4,
    details: [["Marka", "IMT"], ["Modeli", "539"], ["Fuqia", "39 kuaj"], ["Viti", "1988"], ["Pajisje", "Plug, rimorkio"], ["Gjendja", "Mirë"]],
    description: ["Traktor 39 kuaj fuqi me motor të rregulluar dhe goma të reja mbrapa. Përfshihen plugu dhe rimorkio tretonëshe.", "Për më shumë informacion na shkruani në mesazh ose na telefononi gjatë orarit të punës."],
    seller: "Agro Dukagjini",
    sellerType: "Biznes"
  },
  '142': {
    sellerId: 'arta-berisha',
    title: "Mësime private matematike për maturë (çmimi për orë)",
    category: "sherbime",
    categoryName: "Shërbime",
    image: "images/mesime-matematike.jpg",
    alt: "Tabelë e gjelbër shkolle me formula matematikore",
    badge: "",
    badgeColor: "",
    price: 10,
    oldPrice: 0,
    perMonth: false,
    negotiable: false,
    city: "Gjilan",
    area: "Qendër",
    time: "3 ditë",
    views: 190,
    rating: 4.9,
    ratingCount: 21,
    details: [["Modeli", "Mësime matematike"], ["Çmimi", "10 € / orë"], ["Online", "Po"]],
    description: ["Mësuese me përvojë tetëvjeçare ofron mësime matematike për nxënës të shkollës së mesme dhe përgatitje për maturë. Çmimi 10 € për orë, edhe online.", "Për orarin më shkruani në mesazh. Çmimi është fiks."],
    seller: "Arta Berisha",
    sellerType: "Shitës privat"
  }
};

// 1050 -> "1,050 €"
function formatPrice(price) {
  return price.toLocaleString('en-US') + ' €';
}

// Vendos tekst te elementi me këtë id
function setText(id, text) {
  document.getElementById(id).textContent = text;
}

function showListing() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const listing = LISTINGS[id] || userListingToDetails(findUserListing(id));

  // Id e panjohur: fshehim detajet dhe shfaqim mesazhin "Njoftimi nuk u gjet"
  if (!listing) {
    document.getElementById('listing-detail').hidden = true;
    document.getElementById('listing-not-found').hidden = false;
    return;
  }

  document.title = listing.title + ' – MerrJep';

  // Breadcrumb: linku i kategorisë hap katalogun të filtruar
  const categoryLink = document.getElementById('listing-category');
  categoryLink.textContent = listing.categoryName;
  categoryLink.href = 'katalogu.html?kategoria=' + listing.category;

  // Foto dhe etiketa (Premium / I Ri / Si i Ri)
  const image = document.getElementById('listing-image');
  image.src = listing.image;
  image.alt = listing.alt;
  if (listing.badge) {
    const badge = document.getElementById('listing-badge');
    badge.textContent = listing.badge;
    badge.classList.add('badge--' + listing.badgeColor);
    badge.hidden = false;
  }

  // Përmbledhja
  setText('listing-title', listing.title);
  setText('listing-rating', listing.ratingCount > 0
    ? listing.rating.toFixed(1) + ' (' + listing.ratingCount + ' vlerësime)'
    : 'Ende pa vlerësime');
  setText('listing-location', listing.area ? listing.city + ', ' + listing.area : listing.city);
  setText('listing-time', listing.time === 'tani' ? 'Postuar tani' : 'Postuar para ' + listing.time);
  setText('listing-views', listing.views.toLocaleString('en-US') + ' shikime');

  // Çmimi, çmimi i vjetër dhe zbritja në përqindje
  setText('listing-price', formatPrice(listing.price) + (listing.perMonth ? ' / muaj' : ''));
  if (listing.oldPrice) {
    const discount = Math.round((1 - listing.price / listing.oldPrice) * 100);
    const oldPrice = document.getElementById('listing-old-price');
    const discountElement = document.getElementById('listing-discount');
    oldPrice.textContent = formatPrice(listing.oldPrice);
    discountElement.textContent = '-' + discount + '%';
    oldPrice.hidden = false;
    discountElement.hidden = false;
  }
  if (listing.negotiable) {
    const note = document.getElementById('listing-negotiable');
    note.textContent = '✓ Çmim i negociueshëm — shitësi pranon oferta';
    note.classList.add('price-card__note--green');
  }

  // Tabela e detajeve: çdo detaj bëhet një çift <dt> (emri) dhe <dd> (vlera)
  const detailsList = document.getElementById('listing-details');
  listing.details.forEach(function (detail) {
    const row = document.createElement('div');
    row.className = 'details-table__item';
    const label = document.createElement('dt');
    label.textContent = detail[0];
    const value = document.createElement('dd');
    value.textContent = detail[1];
    row.append(label, value);
    detailsList.append(row);
  });

  // Përshkrimi: një paragraf <p> për çdo pjesë
  const description = document.getElementById('listing-description');
  listing.description.forEach(function (text) {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    description.append(paragraph);
  });

  // Shitësi
  setText('seller-avatar', listing.seller.charAt(0));
  setText('seller-name', listing.seller);
  setText('seller-type', listing.sellerType);
  setText('seller-location', listing.area ? listing.city + ', ' + listing.area : listing.city);
  const sellerLink = document.getElementById('seller-link');
  if (listing.sellerId) {
    sellerLink.href = 'profili.html?id=' + listing.sellerId;
  } else {
    sellerLink.hidden = true; // përdoruesit e rinj nuk kanë profil publik
  }

  // Mesazhi pas publikimit (posto.html dërgon këtu me &publikuar=1)
  if (params.get('publikuar') === '1') {
    const published = document.getElementById('listing-published');
    published.textContent = 'Njoftimi juaj u publikua me sukses! Tani shfaqet te njoftimet dhe në ballinë.';
    published.hidden = false;
  }

  // Pronari i njoftimit mund ta fshijë atë
  const user = getCurrentUser();
  if (listing.ownerEmail && user && user.email === listing.ownerEmail) {
    const deleteButton = document.getElementById('delete-listing');
    deleteButton.hidden = false;
    deleteButton.addEventListener('click', function () {
      if (!window.confirm('Doni ta fshini këtë njoftim? Ky veprim nuk kthehet mbrapa.')) return;
      saveUserListings(getUserListings().filter(function (item) {
        return item.id !== id;
      }));
      window.location.href = 'hyrja.html';
    });
  }
}

// Kthen një njoftim të postuar në formën e objekteve te LISTINGS
function userListingToDetails(listing) {
  if (!listing) return null;
  return {
    title: listing.title,
    category: listing.category,
    categoryName: listing.categoryName,
    image: listing.images[0],
    alt: listing.title,
    badge: listing.badge,
    badgeColor: listing.badgeColor,
    price: listing.price,
    oldPrice: null,
    perMonth: false,
    negotiable: listing.negotiable,
    city: listing.city,
    area: listing.area,
    time: timeAgo(listing.createdAt),
    views: 0,
    rating: 0,
    ratingCount: 0,
    details: listing.details,
    description: listing.description.split('\n').filter(function (text) {
      return text.trim() !== '';
    }),
    seller: listing.seller,
    sellerType: 'Shitës privat',
    ownerEmail: listing.ownerEmail,
  };
}

showListing();
