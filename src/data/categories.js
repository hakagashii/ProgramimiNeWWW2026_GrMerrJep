// Kategoritë e platformës.
// - name: emri i plotë (kartelat në faqen kryesore)
// - shortName: emri i shkurtër (navigimi, filtrat, breadcrumb)
// - icon: emri i ikonës te komponenti <Icon />
// - count: numri i njoftimeve që shfaqet në faqen kryesore (statistikë e dizajnit)
// - letter, color, bg: shkronja dhe ngjyrat te hapi 1 i "Posto Njoftim"
export const CATEGORIES = [
  {
    id: 'makina',
    name: 'Makina & Motoçikleta',
    shortName: 'Makina',
    icon: 'car',
    count: 84230,
    letter: 'M',
    color: '#dc2626',
    bg: '#fee2e2',
    subcategories: ['Vetura', 'Motoçikleta', 'Kamionë & Furgona', 'Pjesë këmbimi'],
  },
  {
    id: 'prona',
    name: 'Prona & Qera',
    shortName: 'Prona',
    postName: 'Prona & Qera', // emri te hapi 1 i "Posto Njoftim"
    icon: 'building',
    count: 42180,
    letter: 'P',
    color: '#16a34a',
    bg: '#dcfce7',
    subcategories: ['Apartamente', 'Shtëpi', 'Toka', 'Lokale', 'Me qira'],
  },
  {
    id: 'elektronike',
    name: 'Elektronikë',
    shortName: 'Elektronikë',
    icon: 'smartphone',
    count: 138450,
    letter: 'E',
    color: '#3b6fe0',
    bg: '#dfe8fb',
    subcategories: ['Telefona', 'Laptop & PC', 'Tableta', 'Aksesore', 'TV & Audio', 'Konsola & Lojëra', 'Dronë & Kamera'],
  },
  {
    id: 'veshje',
    name: 'Veshje & Aksesore',
    shortName: 'Veshje',
    icon: 'shoppingBag',
    count: 216700,
    letter: 'V',
    color: '#a43ddb',
    bg: '#f3e5fb',
    subcategories: ['Veshje meshkuj', 'Veshje femra', 'Këpucë', 'Çanta & Aksesore'],
  },
  {
    id: 'mobilje',
    name: 'Mobilje & Shtëpi',
    shortName: 'Mobilje',
    icon: 'monitor',
    count: 58900,
    letter: 'M',
    color: '#d48a2c',
    bg: '#fbeee0',
    subcategories: ['Divane & Kolltukë', 'Tavolina & Karrige', 'Dhoma gjumi', 'Kuzhina', 'Dekor'],
  },
  {
    id: 'pune',
    name: 'Punë & Karrierë',
    shortName: 'Punë',
    icon: 'briefcase',
    count: 24100,
    subcategories: [],
  },
  {
    id: 'sport',
    name: 'Sport & Hobi',
    shortName: 'Sport & Hobi',
    icon: 'activity',
    count: 31400,
    letter: 'S',
    color: '#3a9bd9',
    bg: '#e0f1fb',
    subcategories: ['Biçikleta', 'Fitness', 'Kamping', 'Instrumente muzikore'],
  },
  {
    id: 'libra',
    name: 'Libra & Arsim',
    shortName: 'Libra & Arsim',
    icon: 'book',
    count: 19800,
    letter: 'L',
    color: '#5b3fd6',
    bg: '#e9e4fb',
    subcategories: ['Libra shkollorë', 'Letërsi', 'Kurse & Mësime'],
  },
  {
    id: 'kafshe',
    name: 'Kafshë Shtëpiake',
    shortName: 'Kafshë',
    icon: 'heart',
    count: 8640,
    letter: 'K',
    color: '#d0663a',
    bg: '#f9e6dd',
    subcategories: ['Qen', 'Mace', 'Zogj & Peshq', 'Ushqim & Aksesorë'],
  },
  {
    id: 'femije',
    name: 'Fëmijë & Foshnë',
    shortName: 'Fëmijë',
    icon: 'user',
    count: 44200,
    letter: 'F',
    color: '#d6409f',
    bg: '#fbe4f1',
    subcategories: ['Veshje fëmijësh', 'Lodra', 'Karroca & Ulëse'],
  },
  {
    id: 'bujqesi',
    name: 'Bujqësi & Natyra',
    shortName: 'Bujqësi',
    icon: 'leaf',
    count: 12300,
    letter: 'B',
    color: '#5fa832',
    bg: '#e8f5dc',
    subcategories: ['Makineri bujqësore', 'Fara & Fidanë', 'Bagëti'],
  },
  {
    id: 'sherbime',
    name: 'Shërbime',
    shortName: 'Shërbime',
    icon: 'wrench',
    count: 37600,
    letter: 'S',
    color: '#3f7fb5',
    bg: '#e1ebf4',
    subcategories: ['Riparime', 'Mësime private', 'Transport', 'Pastrim'],
  },
];

// Renditja e kategorive në shiritin e navigimit (si në dizajn)
const NAV_ORDER = ['makina', 'prona', 'elektronike', 'veshje', 'mobilje', 'pune', 'bujqesi', 'sport', 'kafshe', 'femije', 'sherbime'];

// Renditja e kategorive te hapi 1 i "Posto Njoftim" (Punë nuk postohet si produkt)
const POST_ORDER = ['elektronike', 'makina', 'prona', 'veshje', 'mobilje', 'sport', 'kafshe', 'femije', 'libra', 'bujqesi', 'sherbime'];

export function getCategory(id) {
  return CATEGORIES.find((category) => category.id === id);
}

export const NAV_CATEGORIES = NAV_ORDER.map(getCategory);
export const POST_CATEGORIES = POST_ORDER.map(getCategory);

// Kategoritë që mund të filtrohen te faqja e kërkimit (pa "Punë", e cila ka faqen e vet)
export const PRODUCT_CATEGORIES = CATEGORIES.filter((category) => category.id !== 'pune');

// Linku i një kategorie: "Punë" ka faqen e vet, të tjerat hapin kërkimin
export function getCategoryLink(category) {
  return category.id === 'pune' ? '/pune' : `/kerko?kategoria=${category.id}`;
}
