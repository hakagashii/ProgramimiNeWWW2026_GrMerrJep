import { useState, useRef } from 'react';
import Icon from '../../components/Icon/Icon';
import DropdownChip from './DropdownChip';
import useClickOutside from '../../hooks/useClickOutside';
import { PRODUCT_CATEGORIES, getCategory } from '../../data/categories';
import { CONDITIONS, CITIES, PRICE_RANGES, getCondition } from '../../data/options';
import { getActiveFilterChips, getPriceLabel } from '../../utils/listingFilters';
import './FilterBar.css';

// Opsionet e menuve krijohen një herë nga listat në /data (map() -> { value, label })
const CATEGORY_OPTIONS = [
  { value: '', label: 'Të gjitha kategoritë' },
  ...PRODUCT_CATEGORIES.map((category) => ({ value: category.id, label: category.name })),
];
const PRICE_OPTIONS = [
  { value: '', label: 'Çdo çmim' },
  ...PRICE_RANGES.map((range) => ({ value: `${range.min}-${range.max}`, label: range.label })),
];
const CONDITION_OPTIONS = [
  { value: '', label: 'Të gjitha' },
  ...CONDITIONS.map((condition) => ({ value: condition.id, label: condition.label })),
];
const CITY_OPTIONS = [{ value: '', label: 'Kudo' }, ...CITIES.map((city) => ({ value: city, label: city }))];

// Filtrat që kanë menunë e tyre në këtë shirit (të tjerët shfaqen si chip me ×)
const DROPDOWN_KEYS = ['category', 'price', 'condition', 'city'];

// Shiriti i filtrave poshtë header-it: teksti i kërkimit, menutë e shpejta dhe të gjithë filtrat aktivë.
// Çdo filtër aktiv mund të hiqet veçmas me ×, ose të gjithë njëherësh me "Pastro të gjithë filtrat".
function FilterBar({ filters, onChange, onClear }) {
  const [openMenu, setOpenMenu] = useState(null); // emri i menusë së hapur ose null
  const barRef = useRef(null);

  useClickOutside(barRef, () => setOpenMenu(null));

  function toggleMenu(name) {
    setOpenMenu(openMenu === name ? null : name);
  }

  // Zgjedhja e një opsioni: ndryshon filtrin dhe mbyll menunë
  function selectOption(changes) {
    onChange(changes);
    setOpenMenu(null);
  }

  function selectPrice(value) {
    const [min, max] = value === '' ? ['', ''] : value.split('-'); // "100-500" -> ["100", "500"]
    selectOption({ minPrice: min, maxPrice: max });
  }

  const category = getCategory(filters.category);
  const condition = getCondition(filters.condition);
  const hasPrice = filters.minPrice !== '' || filters.maxPrice !== '';
  const activeChips = getActiveFilterChips(filters);
  const otherChips = activeChips.filter((chip) => !DROPDOWN_KEYS.includes(chip.key));

  return (
    <div className="filter-bar">
      <div className="container filter-bar__inner" ref={barRef}>
        <div className="filter-bar__chips">
          {filters.query && (
            <button
              className="filter-chip filter-chip--query"
              onClick={() => onChange({ query: '' })}
              aria-label={`Hiq kërkimin "${filters.query}"`}
            >
              {filters.query}
              <Icon name="x" size={14} strokeWidth={2.5} />
            </button>
          )}

          <DropdownChip
            label={category ? category.name : 'Kategoria'}
            isActive={Boolean(category)}
            options={CATEGORY_OPTIONS}
            value={filters.category}
            onSelect={(value) => selectOption({ category: value, subcategories: [] })}
            onClear={() => selectOption({ category: '', subcategories: [] })}
            isOpen={openMenu === 'category'}
            onToggle={() => toggleMenu('category')}
          />
          <DropdownChip
            label={getPriceLabel(filters.minPrice, filters.maxPrice)}
            isActive={hasPrice}
            options={PRICE_OPTIONS}
            value={hasPrice ? `${filters.minPrice}-${filters.maxPrice}` : ''}
            onSelect={selectPrice}
            onClear={() => selectOption({ minPrice: '', maxPrice: '' })}
            isOpen={openMenu === 'price'}
            onToggle={() => toggleMenu('price')}
          />
          <DropdownChip
            label={condition ? condition.label : 'Gjendja'}
            isActive={Boolean(condition)}
            options={CONDITION_OPTIONS}
            value={filters.condition}
            onSelect={(value) => selectOption({ condition: value })}
            onClear={() => selectOption({ condition: '' })}
            isOpen={openMenu === 'condition'}
            onToggle={() => toggleMenu('condition')}
          />
          <DropdownChip
            label={filters.city || 'Vendndodhja'}
            isActive={filters.city !== ''}
            options={CITY_OPTIONS}
            value={filters.city}
            onSelect={(value) => selectOption({ city: value })}
            onClear={() => selectOption({ city: '' })}
            isOpen={openMenu === 'city'}
            onToggle={() => toggleMenu('city')}
          />

          {/* Filtrat e tjerë aktivë (nënkategori, marka, disponueshmëri, vlerësim...) */}
          {otherChips.map((chip) => (
            <button
              key={chip.key}
              className="filter-chip filter-chip--selected"
              onClick={() => onChange(chip.changes)}
              aria-label={`Hiq filtrin ${chip.label}`}
            >
              {chip.label}
              <Icon name="x" size={14} strokeWidth={2.5} />
            </button>
          ))}
        </div>

        {activeChips.length > 0 && (
          <button className="filter-bar__clear" onClick={onClear}>
            {/* Në celular fjalët "të gjithë" fshihen me CSS, që butoni të zërë më pak vend */}
            Pastro <span className="filter-bar__clear-extra">të gjithë </span>filtrat
          </button>
        )}
      </div>
    </div>
  );
}

export default FilterBar;
