// Listat e opsioneve që përdoren në filtra dhe formularë.

export const CITIES = [
  'Tiranë',
  'Durrës',
  'Vlorë',
  'Shkodër',
  'Elbasan',
  'Korçë',
  'Fier',
  'Berat',
  'Sarandë',
  'Prishtinë',
  'Prizren',
  'Pejë',
  'Gjakovë',
  'Ferizaj',
  'Gjilan',
  'Mitrovicë',
  'Shkup',
  'Tetovë',
];

// badge: ngjyra e etiketës mbi foton e njoftimit (null = pa etiketë)
export const CONDITIONS = [
  { id: 'i-ri', label: 'I Ri', badge: 'green' },
  { id: 'si-i-ri', label: 'Si i Ri', badge: 'amber' },
  { id: 'mire', label: 'Mirë', badge: null },
  { id: 'shume-mire', label: 'Shumë mirë', badge: null },
];

export function getCondition(id) {
  return CONDITIONS.find((condition) => condition.id === id);
}

export const SORT_OPTIONS = [
  { id: 'relevante', label: 'Relevante' },
  { id: 'te-rejat', label: 'Më të rejat' },
  { id: 'cmimi-ulet', label: 'Çmimi më i ulët' },
  { id: 'cmimi-larte', label: 'Çmimi më i lartë' },
  { id: 'emri-az', label: 'Emri A–Z' },
  { id: 'emri-za', label: 'Emri Z–A' },
  { id: 'vleresimi', label: 'Vlerësimi më i lartë' },
];

// Disponueshmëria e produktit (listing.inStock)
export const STOCK_OPTIONS = [
  { id: 'ne-stok', label: 'Në stok' },
  { id: 'jashte-stokut', label: 'Jashtë stokut' },
];

// Vlerësimi minimal i produktit (listing.rating, nga 1 deri në 5)
export const RATING_OPTIONS = [
  { value: '4.5', label: '4.5 e lart' },
  { value: '4', label: '4 e lart' },
  { value: '3', label: '3 e lart' },
];

export const SELLER_TYPES = [
  { id: 'privat', label: 'Privat' },
  { id: 'biznes', label: 'Biznes / Dyqan' },
  { id: 'verifikuar', label: 'Verifikuar' },
];

// Intervalet e gatshme të çmimit te menuja "Çmimi" në shiritin e filtrave
export const PRICE_RANGES = [
  { label: 'Deri në 100 €', min: '', max: 100 },
  { label: '100 € – 500 €', min: 100, max: 500 },
  { label: '500 € – 1,000 €', min: 500, max: 1000 },
  { label: '1,000 € – 5,000 €', min: 1000, max: 5000 },
  { label: 'Mbi 5,000 €', min: 5000, max: '' },
];

// ---------- Punë & Karrierë ----------
// color: ngjyra e etiketës te kartela e punës
export const JOB_TYPES = [
  { id: 'full-time', label: 'Full-time', color: 'blue' },
  { id: 'part-time', label: 'Part-time', color: 'purple' },
  { id: 'remote', label: 'Remote', color: 'green' },
  { id: 'hybrid', label: 'Hybrid', color: 'amber' },
  { id: 'internship', label: 'Internship', color: 'blue' },
];

// chip: emri i shkurtër që shfaqet në shiritin e filtrave
export const INDUSTRIES = [
  { id: 'it', label: 'IT & Teknologji', chip: 'IT & Tech' },
  { id: 'marketing', label: 'Marketing & Media', chip: 'Marketing' },
  { id: 'finance', label: 'Finance & Kontabilitet', chip: 'Finance' },
  { id: 'design', label: 'Dizajn & Kreativitet', chip: 'Design' },
  { id: 'sales', label: 'Shitje & Tregti', chip: 'Sales' },
  { id: 'education', label: 'Arsim & Trajnim', chip: null },
];

export const EXPERIENCE_LEVELS = [
  { id: 'pa-eksperience', label: 'Pa eksperiencë' },
  { id: '1-2', label: '1–2 vite' },
  { id: '3-5', label: '3–5 vite' },
  { id: '5+', label: '5+ vite' },
];

export const JOB_SORT_OPTIONS = [
  { id: 'te-rejat', label: 'Më të rejat' },
  { id: 'paga-larte', label: 'Paga më e lartë' },
  { id: 'paga-ulet', label: 'Paga më e ulët' },
];
