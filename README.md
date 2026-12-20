# MerrJep – Gjej, Shit, Blej

Projekt për lëndën **Programimi në WWW**: platformë njoftimesh (blej/shit) e ndërtuar me **React**, sipas dizajnit në Figma.

## Si ekzekutohet

Kërkon **Node.js 18** ose më të ri.

```bash
npm install      # instalon varësitë (vetëm herën e parë)
npm run dev      # nis serverin e zhvillimit
```

Pastaj hapni adresën që shfaqet në terminal (zakonisht http://localhost:5173).

Komanda të tjera:

```bash
npm run build    # krijon versionin final në folderin dist/
npm run preview  # shfaq versionin e ndërtuar
```

## Llogaria demo

| Email              | Fjalëkalimi |
| ------------------ | ----------- |
| demo@merrjep.com   | Demo1234    |

Mund të krijoni edhe llogari të re te **Hyr → Regjistrohu**.

## Teknologjitë

- React 18 (komponentë funksionalë, hooks)
- React Router 6 (navigimi mes faqeve)
- Vite (serveri i zhvillimit dhe build-i)
- CSS i thjeshtë (një skedar CSS për çdo komponent)
- `fetch()` për të dhënat JSON te `public/api/` dhe `localStorage` për të dhënat e përdoruesit

## Kërkimi dhe filtrat

Faqja **/kerko** i llogarit rezultatet në tre hapa (`src/pages/Search/SearchPage.jsx`):

1. **Kërkimi me tekst** (`src/utils/search.js`): teksti ndahet në fjalë dhe çdo fjalë duhet të gjendet
   te titulli, marka/modeli, kategoria ose përshkrimi. Nuk ka rëndësi shkronjat e mëdha/të vogla dhe
   "ë/ç"; pranohen fjalë të pjesshme ("sams" → Samsung) dhe gabime të vogla shkrimi ("samsnug").
   Rezultatet renditen sipas përputhjes (titulli vlen më shumë se përshkrimi).
2. **Filtrat** (`src/utils/listingFilters.js`) aplikohen mbi rezultatet e kërkimit: kategoria,
   nënkategoria, çmimi min/max, gjendja, marka, disponueshmëria, vlerësimi, qyteti, lloji i shitësit.
3. **Renditja**: relevante, më të rejat, çmimi ↑/↓, emri A–Z/Z–A, vlerësimi më i lartë.

Të gjithë filtrat ruhen në URL (p.sh. `/kerko?q=samsung&kategoria=elektronike&nenkategoria=Telefona&min=200&max=800`),
prandaj butoni "Back" dhe ndarja e linkut funksionojnë.

## Struktura

```
public/
  api/            listings.json, sellers.json, jobs.json (të dhënat demo)
  images/         fotot e njoftimeve dhe të shitësve
src/
  components/     komponentë të ripërdorshëm (Header, ListingCard, Modal, ...)
  context/        AuthContext (përdoruesi) dhe MarketContext (njoftimet, të preferuarat, bisedat)
  data/           kategoritë, opsionet e filtrave, faqet informuese
  hooks/          useFetch, useLocalStorage, useClickOutside
  pages/          një folder për çdo faqe (Home, Search, ListingDetail, ...)
  styles/         global.css (ngjyrat, butonat, fushat e formularëve)
  utils/          funksione ndihmëse (formatimi, filtrimi, validimi)
  App.jsx         rrugët (routes) e aplikacionit
  main.jsx        pika e hyrjes
```

## Fotot e produkteve

Fotot e produkteve të reja janë marrë nga [Wikimedia Commons](https://commons.wikimedia.org) me licenca të lira
(CC0, CC BY, CC BY-SA ose domen publik), të zvogëluara në 720px. Autori, licenca dhe burimi i secilës foto
janë te skedari [`KREDITE_E_FOTOVE.md`](KREDITE_E_FOTOVE.md).

## Shënim

Nuk ka server: të dhënat që krijon përdoruesi (njoftimet, bisedat, llogaritë) ruhen vetëm në `localStorage` të shfletuesit. Për t'i fshirë të gjitha, pastroni të dhënat e faqes nga shfletuesi (DevTools → Application → Local Storage).
