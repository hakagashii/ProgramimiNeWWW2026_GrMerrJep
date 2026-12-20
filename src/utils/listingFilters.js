// Logjika e filtrimit dhe renditjes së njoftimeve.
// Janë funksione "të pastra": marrin të dhëna dhe kthejnë rezultat të ri pa ndryshuar asgjë.
// Kërkimi me tekst është te utils/search.js; këtu aplikohen filtrat mbi rezultatet e kërkimit.
import { getCategory } from '../data/categories';
import { getCondition, SELLER_TYPES, STOCK_OPTIONS } from '../data/options';
import { formatPrice } from './format';

export const EMPTY_FILTERS = {
  query: '',
  category: '',
  subcategories: [],
  minPrice: '',
  maxPrice: '',
  condition: '',
  brands: [],
  city: '',
  sellerTypes: [],
  stock: '', // "ne-stok" | "jashte-stokut"
  minRating: '', // p.sh. "4" = 4 yje e lart
  premium: false,
  sort: 'relevante',
  page: 1,
};

// "Apple,Samsung" -> ["Apple", "Samsung"]
function splitList(value) {
  return value ? value.split(',') : [];
}

// Filtrat ruhen në URL (p.sh. /kerko?q=samsung&kategoria=elektronike&min=200&max=800).
// Kështu butoni "Back" i shfletuesit funksionon dhe linku i kërkimit mund të ndahet.
export function readFiltersFromParams(params) {
  return {
    query: params.get('q') || '',
    category: params.get('kategoria') || '',
    subcategories: splitList(params.get('nenkategoria')),
    minPrice: params.get('min') || '',
    maxPrice: params.get('max') || '',
    condition: params.get('gjendja') || '',
    brands: splitList(params.get('marka')),
    city: params.get('qyteti') || '',
    sellerTypes: splitList(params.get('shitesi')),
    stock: params.get('stoku') || '',
    minRating: params.get('vleresimi') || '',
    premium: params.get('premium') === '1',
    sort: params.get('rendit') || 'relevante',
    page: Number(params.get('faqja')) || 1,
  };
}

// E kundërta: nga objekti i filtrave krijojmë parametrat e URL-së (vetëm ata që kanë vlerë)
export function filtersToParams(filters) {
  const params = {};
  if (filters.query) params.q = filters.query;
  if (filters.category) params.kategoria = filters.category;
  if (filters.subcategories.length > 0) params.nenkategoria = filters.subcategories.join(',');
  if (filters.minPrice !== '') params.min = filters.minPrice;
  if (filters.maxPrice !== '') params.max = filters.maxPrice;
  if (filters.condition) params.gjendja = filters.condition;
  if (filters.brands.length > 0) params.marka = filters.brands.join(',');
  if (filters.city) params.qyteti = filters.city;
  if (filters.sellerTypes.length > 0) params.shitesi = filters.sellerTypes.join(',');
  if (filters.stock) params.stoku = filters.stock;
  if (filters.minRating) params.vleresimi = filters.minRating;
  if (filters.premium) params.premium = '1';
  if (filters.sort !== 'relevante') params.rendit = filters.sort;
  if (filters.page > 1) params.faqja = filters.page;
  return params;
}

// Njoftimet pa fushën "inStock" (p.sh. ato të vjetra) llogariten si në stok
export function isInStock(listing) {
  return listing.inStock !== false;
}

// Kthen vetëm njoftimet që plotësojnë TË GJITHË filtrat njëkohësisht.
// getSeller: funksion që kthen shitësin e njoftimit (për filtrin "Lloji i shitësit")
export function filterListings(listings, filters, getSeller) {
  return listings.filter((listing) => {
    if (filters.category && listing.category !== filters.category) return false;
    if (filters.subcategories.length > 0 && !filters.subcategories.includes(listing.subcategory)) return false;
    if (filters.minPrice !== '' && listing.price < Number(filters.minPrice)) return false;
    if (filters.maxPrice !== '' && listing.price > Number(filters.maxPrice)) return false;
    if (filters.condition && listing.condition !== filters.condition) return false;
    if (filters.brands.length > 0 && !filters.brands.includes(listing.brand)) return false;
    if (filters.city && listing.city !== filters.city) return false;
    if (filters.stock === 'ne-stok' && !isInStock(listing)) return false;
    if (filters.stock === 'jashte-stokut' && isInStock(listing)) return false;
    if (filters.minRating && (listing.rating || 0) < Number(filters.minRating)) return false;
    if (filters.premium && !listing.premium) return false;

    if (filters.sellerTypes.length > 0) {
      const seller = getSeller(listing);
      if (!seller) return false;
      // "Privat" dhe "Biznes" janë lloje; "Verifikuar" kontrollohet veçmas
      const types = filters.sellerTypes.filter((type) => type !== 'verifikuar');
      if (types.length > 0 && !types.includes(seller.type)) return false;
      if (filters.sellerTypes.includes('verifikuar') && !seller.verified) return false;
    }
    return true;
  });
}

// Si filterListings, por pa disa filtra (keys). Përdoret për numrat pranë opsioneve:
// p.sh. numri pranë çdo marke llogaritet me të gjithë filtrat e tjerë, por pa filtrin "marka",
// që përdoruesi të shohë sa rezultate do të marrë nëse zgjedh atë markë.
export function filterListingsExcept(listings, filters, getSeller, keys) {
  const withoutKeys = { ...filters };
  keys.forEach((key) => {
    withoutKeys[key] = EMPTY_FILTERS[key];
  });
  return filterListings(listings, withoutKeys, getSeller);
}

// Kthen një kopje të renditur (sort() ndryshon array-in, prandaj e kopjojmë me spread)
export function sortListings(listings, sort) {
  const sorted = [...listings];
  if (sort === 'te-rejat') sorted.sort((a, b) => b.postedAt - a.postedAt);
  if (sort === 'cmimi-ulet') sorted.sort((a, b) => a.price - b.price);
  if (sort === 'cmimi-larte') sorted.sort((a, b) => b.price - a.price);
  // localeCompare me "sq" rendit sipas alfabetit shqip (ç pas c, ë pas e, ...)
  if (sort === 'emri-az') sorted.sort((a, b) => a.title.localeCompare(b.title, 'sq'));
  if (sort === 'emri-za') sorted.sort((a, b) => b.title.localeCompare(a.title, 'sq'));
  // Vlerësimi më i lartë; me vlerësim të njëjtë del ai me më shumë vlerësime
  if (sort === 'vleresimi') {
    sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0) || (b.ratingCount || 0) - (a.ratingCount || 0));
  }
  return sorted; // "relevante" = renditja e kërkimit (më të përshtatshmit të parët)
}

// Numëron elementet sipas një vlere, p.sh. countBy(listings, l => l.brand) -> { Apple: 17, Sony: 1 }
export function countBy(items, getKey) {
  return items.reduce((counts, item) => {
    const key = getKey(item);
    if (key) counts[key] = (counts[key] || 0) + 1;
    return counts;
  }, {});
}

// Teksti i një intervali çmimi, p.sh. "200 € – 800 €", "Mbi 5,000 €" ose "Deri në 100 €"
export function getPriceLabel(minPrice, maxPrice) {
  if (minPrice === '' && maxPrice === '') return 'Çmimi';
  if (minPrice === '') return `Deri në ${formatPrice(maxPrice)}`;
  if (maxPrice === '') return `Mbi ${formatPrice(minPrice)}`;
  return `${formatPrice(minPrice)} – ${formatPrice(maxPrice)}`;
}

// Lista e filtrave aktivë (pa tekstin e kërkimit), për t'i shfaqur si "chip" që hiqen me ×.
// key: emri i filtrit; label: teksti; changes: çfarë ndryshon kur hiqet ky filtër
export function getActiveFilterChips(filters) {
  const chips = [];
  const category = getCategory(filters.category);
  const condition = getCondition(filters.condition);

  if (category) chips.push({ key: 'category', label: category.name, changes: { category: '', subcategories: [] } });
  filters.subcategories.forEach((subcategory) => {
    const remaining = filters.subcategories.filter((item) => item !== subcategory);
    chips.push({ key: `subcategory-${subcategory}`, label: subcategory, changes: { subcategories: remaining } });
  });
  if (filters.minPrice !== '' || filters.maxPrice !== '') {
    chips.push({ key: 'price', label: getPriceLabel(filters.minPrice, filters.maxPrice), changes: { minPrice: '', maxPrice: '' } });
  }
  if (condition) chips.push({ key: 'condition', label: condition.label, changes: { condition: '' } });
  filters.brands.forEach((brand) => {
    const remaining = filters.brands.filter((item) => item !== brand);
    chips.push({ key: `brand-${brand}`, label: brand, changes: { brands: remaining } });
  });
  if (filters.city) chips.push({ key: 'city', label: filters.city, changes: { city: '' } });
  filters.sellerTypes.forEach((typeId) => {
    const type = SELLER_TYPES.find((item) => item.id === typeId);
    const remaining = filters.sellerTypes.filter((item) => item !== typeId);
    if (type) chips.push({ key: `seller-${typeId}`, label: type.label, changes: { sellerTypes: remaining } });
  });
  const stock = STOCK_OPTIONS.find((option) => option.id === filters.stock);
  if (stock) chips.push({ key: 'stock', label: stock.label, changes: { stock: '' } });
  if (filters.minRating) chips.push({ key: 'rating', label: `★ ${filters.minRating} e lart`, changes: { minRating: '' } });
  if (filters.premium) chips.push({ key: 'premium', label: 'Premium', changes: { premium: false } });
  return chips;
}

// A ka të paktën një filtër aktiv (përveç tekstit të kërkimit dhe renditjes)?
export function hasActiveFilters(filters) {
  return getActiveFilterChips(filters).length > 0;
}
