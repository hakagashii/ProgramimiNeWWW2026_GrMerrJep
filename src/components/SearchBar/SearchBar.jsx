import { useState, useEffect, useRef, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../Icon/Icon';
import SearchSuggestions from './SearchSuggestions';
import { MarketContext } from '../../context/MarketContext';
import useClickOutside from '../../hooks/useClickOutside';
import { searchListings } from '../../utils/search';
import { countBy } from '../../utils/listingFilters';
import { CITIES } from '../../data/options';
import './SearchBar.css';

const PLACEHOLDERS = {
  header: 'Kërko produkte, marka, kategori...',
  hero: "ç'po kërkon? p.sh. iPhone 14, Samsung, Golf 7...",
  compact: 'Kërko...',
};

const MAX_PRODUCTS = 5; // sa produkte shfaqen te sugjerimet
const MAX_GROUPS = 2; // sa sugjerime "në nënkategorinë..."

// Fusha e kërkimit. variant: "header" (në header), "hero" (faqja kryesore), "compact" (pa qytet)
// Gjatë shkrimit shfaq sugjerime me produkte; klikimi mbi to hap produktin.
function SearchBar({ variant = 'header', initialQuery = '', initialCity = '' }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { listings } = useContext(MarketContext);
  const [query, setQuery] = useState(initialQuery);
  const [city, setCity] = useState(initialCity);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1); // produkti i zgjedhur me shigjeta (-1 = asnjë)
  const formRef = useRef(null);
  const inputRef = useRef(null);

  useClickOutside(formRef, () => setShowSuggestions(false));

  // Kur ndryshon URL-ja (p.sh. kërkim i ri), përditësojmë edhe tekstin në fushë
  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setCity(initialCity);
  }, [initialCity]);

  // Krijon linkun e faqes së kërkimit. Në faqen /kerko ruhen filtrat ekzistues
  // (kategoria, çmimi, ...), që kërkimi i ri të mos i fshijë ata.
  function buildSearchLink(changes) {
    const params = new URLSearchParams(location.pathname === '/kerko' ? location.search : '');
    params.delete('faqja'); // kërkimi i ri fillon nga faqja 1
    Object.keys(changes).forEach((key) => {
      if (changes[key]) params.set(key, changes[key]);
      else params.delete(key);
    });
    return `/kerko?${params.toString()}`;
  }

  // ---------- Sugjerimet ----------
  const trimmedQuery = query.trim();
  const isOpen = showSuggestions && trimmedQuery.length >= 2; // sugjerime nga 2 shkronja e lart
  // Nëse është zgjedhur qyteti, sugjerimet merren vetëm nga ai qytet
  const cityListings = city ? listings.filter((listing) => listing.city === city) : listings;
  const matches = isOpen ? searchListings(cityListings, trimmedQuery) : [];
  const suggestedProducts = matches.slice(0, MAX_PRODUCTS);

  // Nënkategoritë me më shumë rezultate, p.sh. "samsung" në Telefona (8)
  const groupCounts = countBy(matches, (listing) => `${listing.category}|${listing.subcategory}`);
  const groups = Object.keys(groupCounts)
    .sort((a, b) => groupCounts[b] - groupCounts[a])
    .slice(0, MAX_GROUPS)
    .filter((key) => groupCounts[key] < matches.length) // nuk ka kuptim nëse janë të gjitha në një nënkategori
    .map((key) => {
      const [category, subcategory] = key.split('|');
      const link = buildSearchLink({ q: trimmedQuery, qyteti: city, kategoria: category, nenkategoria: subcategory });
      return { category, subcategory, count: groupCounts[key], link };
    });


  function closeSuggestions() {
    setShowSuggestions(false);
    setActiveIndex(-1);
  }

  function handleChange(event) {
    setQuery(event.target.value);
    setShowSuggestions(true);
    setActiveIndex(-1);
  }

  // Tastiera: ↓/↑ lëviz mes produkteve, Enter hap produktin e zgjedhur, Escape mbyll listën
  function handleKeyDown(event) {
    if (!isOpen) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex(Math.min(activeIndex + 1, suggestedProducts.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex(Math.max(activeIndex - 1, -1));
    } else if (event.key === 'Escape') {
      event.preventDefault(); // shfletuesi do ta fshinte tekstin e fushës "search"; ne mbyllim vetëm listën
      closeSuggestions();
    } else if (event.key === 'Enter' && activeIndex >= 0) {
      event.preventDefault(); // mos dërgo formularin, hap produktin
      closeSuggestions();
      navigate(`/njoftim/${suggestedProducts[activeIndex].id}`);
    }
  }

  function handleSubmit(event) {
    event.preventDefault(); // formulari të mos e rifreskojë faqen
    closeSuggestions();
    navigate(buildSearchLink({ q: trimmedQuery, qyteti: city }));
  }

  // Butoni ×: pastron fushën; në faqen e kërkimit heq edhe kërkimin nga rezultatet
  function handleClear() {
    setQuery('');
    closeSuggestions();
    inputRef.current.focus();
    if (location.pathname === '/kerko') {
      navigate(buildSearchLink({ q: '' }));
    }
  }

  return (
    <form className={`search-bar search-bar--${variant}`} onSubmit={handleSubmit} role="search" ref={formRef}>
      {variant === 'hero' && <Icon name="search" size={20} className="search-bar__lead-icon" />}

      <input
        ref={inputRef}
        className="search-bar__input"
        type="search"
        value={query}
        onChange={handleChange}
        onFocus={() => setShowSuggestions(true)}
        onKeyDown={handleKeyDown}
        placeholder={PLACEHOLDERS[variant]}
        aria-label="Çfarë po kërkoni?"
        aria-expanded={isOpen}
        aria-controls="search-suggestions"
        autoComplete="off"
      />

      {query !== '' && (
        <button type="button" className="search-bar__clear" onClick={handleClear} aria-label="Pastro kërkimin">
          <Icon name="x" size={16} strokeWidth={2.4} />
        </button>
      )}

      {variant !== 'compact' && (
        <label className="search-bar__city">
          <Icon name="mapPin" size={18} />
          <select value={city} onChange={(e) => setCity(e.target.value)} aria-label="Qyteti">
            <option value="">Kudo</option>
            {CITIES.map((cityName) => (
              <option key={cityName} value={cityName}>
                {cityName}
              </option>
            ))}
          </select>
        </label>
      )}

      <button type="submit" className="search-bar__button" aria-label="Kërko">
        {variant === 'hero' ? 'Kërko' : <Icon name="search" size={20} strokeWidth={2.4} />}
      </button>

      {isOpen && (
        <SearchSuggestions
          query={trimmedQuery}
          products={suggestedProducts}
          groups={groups}
          total={matches.length}
          activeIndex={activeIndex}
          allResultsLink={buildSearchLink({ q: trimmedQuery, qyteti: city })}
          onPick={closeSuggestions}
        />
      )}
    </form>
  );
}

export default SearchBar;
