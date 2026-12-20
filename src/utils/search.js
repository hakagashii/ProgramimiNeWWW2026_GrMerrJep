// Kërkimi i njoftimeve me tekst.
// Ideja: teksti ndahet në fjalë; çdo fjalë e kërkimit duhet të gjendet te njoftimi
// (në titull, markë, model, kategori ose përshkrim). Sa më e mirë përputhja, aq më lart del njoftimi.
import { getCategory } from '../data/categories';
import { normalizeText } from './format';

// Fjalë shumë të zakonshme që nuk ndihmojnë në kërkim ("telefon me garanci" -> "telefon garanci")
const STOP_WORDS = ['me', 'per', 'dhe', 'i', 'e', 'te', 'ne', 'nga', 'apo', 'the'];

// Sa "pikë" vlen një përputhje në secilën pjesë të njoftimit
const FIELD_WEIGHTS = { title: 3, brand: 2, category: 2, description: 1 };

// "Samsung Galaxy S24-Ultra, 256GB" -> ["samsung", "galaxy", "s24", "ultra", "256gb"]
export function splitWords(text) {
  return normalizeText(text)
    .split(/[^a-z0-9]+/)
    .filter((word) => word !== '');
}

// Fjalët e kërkimit pa fjalët e zakonshme (nëse mbeten bosh, mbajmë fjalët origjinale)
function getQueryWords(query) {
  const words = splitWords(query);
  const importantWords = words.filter((word) => !STOP_WORDS.includes(word));
  return importantWords.length > 0 ? importantWords : words;
}

// Distanca mes dy fjalëve: sa ndryshime (shto, fshi, ndrysho ose ndërro vendet e dy shkronjave)
// duhen për ta kthyer fjalën a në fjalën b. P.sh. "samsnug" -> "samsung" = 1 (ndërrim vendesh).
// Llogaritet me një tabelë (matricë) ku qeliza [i][j] = distanca mes i shkronjave të a dhe j të b.
export function editDistance(a, b) {
  const table = [];
  for (let i = 0; i <= a.length; i++) {
    table.push([i]); // nga i shkronja në 0 shkronja duhen i fshirje
  }
  for (let j = 1; j <= b.length; j++) {
    table[0][j] = j;
  }

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      table[i][j] = Math.min(
        table[i - 1][j] + 1, // fshirje
        table[i][j - 1] + 1, // shtim
        table[i - 1][j - 1] + cost // ndryshim (ose asgjë nëse shkronjat janë të njëjta)
      );
      // Dy shkronja fqinje me vende të ndërruara ("nu" -> "un") llogariten si një gabim i vetëm
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        table[i][j] = Math.min(table[i][j], table[i - 2][j - 2] + 1);
      }
    }
  }
  return table[a.length][b.length];
}

// Sa gabime shkrimi lejohen: fjalët e shkurtra (p.sh. "s24", "tv") duhet të jenë të sakta
function allowedTypos(word) {
  if (word.length >= 7) return 2;
  if (word.length >= 4) return 1;
  return 0;
}

// Sa "e lirë" lejohet të jetë përputhja e një fjale të kërkimit:
// STRICT = fjalë e plotë ose fillimi i fjalës, INSIDE = edhe brenda një fjale tjetër, FUZZY = edhe me gabime shkrimi
const STRICT = 0;
const INSIDE = 1;
const FUZZY = 2;

// Sa mirë përputhet një fjalë e kërkimit me një fjalë të njoftimit (0 = aspak, 1 = plotësisht)
function wordMatch(queryWord, word, level) {
  if (word === queryWord) return 1; // e njëjta fjalë
  if (word.startsWith(queryWord)) return 0.8; // fjalë e pjesshme: "sams" -> "samsung"
  if (level >= INSIDE && queryWord.length >= 3 && word.includes(queryWord)) return 0.6; // "phone" -> "iphone"

  if (level >= FUZZY) {
    const typos = allowedTypos(queryWord);
    if (typos === 0) return 0;
    // Krahasojmë me gjithë fjalën dhe me fillimin e saj (për fjalë të pjesshme me gabim: "telefn" -> "telefo...")
    const distance = Math.min(editDistance(queryWord, word), editDistance(queryWord, word.slice(0, queryWord.length)));
    if (distance <= typos) return 0.5;
  }
  return 0;
}

// Fjalët e njoftimit, të ndara sipas pjesës ku ndodhen
function getListingFields(listing) {
  const category = getCategory(listing.category);
  const details = (listing.details || []).map((detail) => detail.value).join(' ');
  const title = splitWords(listing.title);
  return {
    title,
    brand: splitWords(`${listing.brand} ${listing.model}`),
    category: splitWords(`${category ? category.name : ''} ${listing.subcategory}`),
    description: splitWords(`${listing.description} ${details}`),
    compactTitle: title.join(''), // "iphone14pro..." për kërkime pa hapësira si "iphone14"
  };
}

// Pikët më të mira të një fjale të kërkimit te një njoftim (0 = fjala nuk u gjet)
function scoreWord(queryWord, fields, level) {
  let best = 0;

  // Titulli, marka dhe kategoria: sipas nivelit lejohen edhe përputhje brenda fjalës ose me gabime shkrimi
  ['title', 'brand', 'category'].forEach((field) => {
    fields[field].forEach((word) => {
      best = Math.max(best, wordMatch(queryWord, word, level) * FIELD_WEIGHTS[field]);
    });
  });

  // Përshkrimi: vetëm fjalë të plota ose fillimi i fjalës (fjalët me 1-3 shkronja duhet të jenë të plota)
  if (best === 0) {
    fields.description.forEach((word) => {
      if (word === queryWord || (queryWord.length >= 4 && word.startsWith(queryWord))) {
        best = Math.max(best, FIELD_WEIGHTS.description);
      }
    });
  }

  // P.sh. "iphone14" gjendet te titulli "iPhone 14 ..."
  if (best === 0 && level >= INSIDE && queryWord.length >= 4 && fields.compactTitle.includes(queryWord)) {
    best = 1;
  }
  return best;
}

// Pikët e një njoftimi për një kërkim. 0 = njoftimi nuk përputhet (mungon të paktën një fjalë).
function getScore(fields, queryWords, levels, normalizedQuery) {
  let total = 0;

  for (let i = 0; i < queryWords.length; i++) {
    const score = scoreWord(queryWords[i], fields, levels[i]);
    if (score === 0) return 0; // të gjitha fjalët duhet të gjenden
    total += score;
  }

  // Bonus kur i gjithë teksti i kërkimit gjendet njësoj në titull (p.sh. "s24 ultra")
  const title = fields.title.join(' ');
  if (title.includes(normalizedQuery)) total += title.startsWith(normalizedQuery) ? 4 : 2;
  return total;
}

// Për çdo fjalë të kërkimit zgjedhim përputhjen më të rreptë që gjen të paktën një njoftim.
// Kështu "nike" gjen vetëm Nike-n (jo "elektronike"), "golf" gjen Golf-in (jo "gold"),
// "phone" gjen "iphone" (nuk ka fjalë që fillon me "phone") dhe "samsnug" gjen "samsung" (gabim shkrimi).
function getMatchLevel(queryWord, allFields) {
  if (allFields.some((fields) => scoreWord(queryWord, fields, STRICT) > 0)) return STRICT;
  if (allFields.some((fields) => scoreWord(queryWord, fields, INSIDE) > 0)) return INSIDE;
  return FUZZY;
}

// Kthen njoftimet që përputhen me kërkimin, të renditura sipas përputhjes (më e mira e para).
// Nëse kërkimi është bosh, kthen të gjitha njoftimet pa i ndryshuar renditjen.
export function searchListings(listings, query) {
  const queryWords = getQueryWords(query);
  if (queryWords.length === 0) return listings;

  const allFields = listings.map(getListingFields); // fjalët e çdo njoftimi, të llogaritura një herë
  const levels = queryWords.map((queryWord) => getMatchLevel(queryWord, allFields));
  const normalizedQuery = queryWords.join(' ');

  return listings
    .map((listing, index) => ({ listing, score: getScore(allFields[index], queryWords, levels, normalizedQuery) }))
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score) // sort() është i qëndrueshëm: me pikë të barabarta ruhet renditja
    .map((result) => result.listing);
}
