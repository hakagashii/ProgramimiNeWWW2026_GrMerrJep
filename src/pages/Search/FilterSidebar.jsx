import { useState } from 'react';
import Icon from '../../components/Icon/Icon';
import Checkbox from '../../components/Checkbox/Checkbox';
import CitySelect from '../../components/CitySelect/CitySelect';
import PriceFilter from './PriceFilter';
import { PRODUCT_CATEGORIES, getCategory } from '../../data/categories';
import { CONDITIONS, SELLER_TYPES, STOCK_OPTIONS, RATING_OPTIONS } from '../../data/options';
import { countBy, filterListingsExcept, isInStock } from '../../utils/listingFilters';
import { formatNumber } from '../../utils/format';
import './FilterSidebar.css';

const VISIBLE_ITEMS = 5; // sa elemente shfaqen para "+ Shiko më shumë"

// Shton ose heq një vlerë nga lista (për checkbox-et me zgjedhje të shumëfishtë)
function toggleInList(list, value) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

// Opsion me zgjedhje të vetme (radio), me numrin e rezultateve në të djathtë
function RadioOption({ name, label, checked, count, onChange }) {
  return (
    <label className={`filter-radio ${checked ? 'filter-radio--checked' : ''}`}>
      <input type="radio" name={name} checked={checked} onChange={onChange} />
      <span className="filter-radio__circle" />
      <span className="filter-radio__label">{label}</span>
      {count !== undefined && <span className="filter-radio__count">{formatNumber(count)}</span>}
    </label>
  );
}

// Paneli anësor i filtrave. Çdo ndryshim aplikohet menjëherë (onChange përditëson URL-në).
// listings: njoftimet që përputhen me tekstin e kërkimit – filtrat aplikohen mbi to,
// kështu që asnjë filtër nuk e anashkalon kërkimin.
function FilterSidebar({ filters, listings, getSeller, resultCount, onChange, onClear, isOpen, onClose }) {
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [showAllBrands, setShowAllBrands] = useState(false);

  // Numri pranë çdo opsioni = sa rezultate do të kishte nëse zgjidhet ai opsion.
  // Llogaritet me të gjithë filtrat e tjerë aktivë, por pa filtrin e vetë seksionit.
  function listingsWithout(keys) {
    return filterListingsExcept(listings, filters, getSeller, keys);
  }
  const categoryCounts = countBy(listingsWithout(['category', 'subcategories']), (listing) => listing.category);
  const subcategoryCounts = countBy(listingsWithout(['subcategories']), (listing) => listing.subcategory);
  const brandCounts = countBy(listingsWithout(['brands']), (listing) => listing.brand);
  const stockCounts = countBy(listingsWithout(['stock']), (listing) => (isInStock(listing) ? 'ne-stok' : 'jashte-stokut'));
  const ratingListings = listingsWithout(['minRating']);
  const priceListings = listingsWithout(['minPrice', 'maxPrice']);

  // Markat renditen sipas numrit të rezultateve. Markat e zgjedhura shfaqen gjithmonë (edhe me 0),
  // që përdoruesi të mund t'i heqë.
  const brands = Object.keys(brandCounts);
  filters.brands.forEach((brand) => {
    if (!brands.includes(brand)) brands.push(brand);
  });
  brands.sort((a, b) => (brandCounts[b] || 0) - (brandCounts[a] || 0) || a.localeCompare(b));
  const visibleBrands = showAllBrands ? brands : brands.slice(0, VISIBLE_ITEMS);

  // Kufiri i slider-it: çmimi më i lartë mes rezultateve, i rrumbullakosur lart (p.sh. 1050 -> 1100)
  const highestPrice = Math.max(0, ...priceListings.map((listing) => listing.price));
  let priceStep = 10;
  if (highestPrice > 2000) priceStep = 50;
  if (highestPrice > 10000) priceStep = 500;
  const priceCeiling = Math.max(Math.ceil(highestPrice / (priceStep * 10)) * priceStep * 10, 100);

  const selectedCategory = getCategory(filters.category);
  // Kategoritë me më shumë rezultate dalin të parat (sort() në një kopje, që lista origjinale të mos ndryshojë)
  const sortedCategories = [...PRODUCT_CATEGORIES].sort((a, b) => (categoryCounts[b.id] || 0) - (categoryCounts[a.id] || 0));
  const visibleCategories = showAllCategories ? sortedCategories : sortedCategories.slice(0, VISIBLE_ITEMS);
  const subcategories = selectedCategory ? selectedCategory.subcategories : [];
  const visibleSubcategories = showAllCategories ? subcategories : subcategories.slice(0, VISIBLE_ITEMS);
  const hiddenCount = selectedCategory ? subcategories.length - VISIBLE_ITEMS : PRODUCT_CATEGORIES.length - VISIBLE_ITEMS;

  function toggleCategory(categoryId) {
    const newCategory = filters.category === categoryId ? '' : categoryId;
    // Nënkategoritë i përkasin kategorisë, prandaj pastrohen kur ndryshon kategoria
    onChange({ category: newCategory, subcategories: [] });
    setShowAllCategories(false);
  }

  return (
    <>
      {isOpen && <div className="filter-sidebar__overlay" onClick={onClose} />}

      <aside className={`filter-sidebar ${isOpen ? 'filter-sidebar--open' : ''}`} aria-label="Filtrat">
        <div className="filter-sidebar__header">
          <h2>Filtrat</h2>
          <button className="filter-sidebar__reset" onClick={onClear}>
            Pastro
          </button>
          <button className="filter-sidebar__close" onClick={onClose} aria-label="Mbyll filtrat">
            <Icon name="x" size={22} />
          </button>
        </div>

        <div className="filter-sidebar__body">
          <section className="filter-section">
            <h3 className="filter-section__title">Kategoria</h3>
            {selectedCategory ? (
              <>
                <Checkbox
                  label={selectedCategory.shortName}
                  checked
                  count={categoryCounts[selectedCategory.id] || 0}
                  onChange={() => toggleCategory(selectedCategory.id)}
                />
                {visibleSubcategories.map((subcategory) => (
                  <Checkbox
                    key={subcategory}
                    label={subcategory}
                    checked={filters.subcategories.includes(subcategory)}
                    count={subcategoryCounts[subcategory] || 0}
                    onChange={() => onChange({ subcategories: toggleInList(filters.subcategories, subcategory) })}
                  />
                ))}
              </>
            ) : (
              visibleCategories.map((category) => (
                <Checkbox
                  key={category.id}
                  label={category.shortName}
                  checked={false}
                  count={categoryCounts[category.id] || 0}
                  onChange={() => toggleCategory(category.id)}
                />
              ))
            )}
            {hiddenCount > 0 && (
              <button className="filter-section__more" onClick={() => setShowAllCategories(!showAllCategories)}>
                {showAllCategories ? '− Shiko më pak' : '+ Shiko më shumë'}
              </button>
            )}
          </section>

          <section className="filter-section">
            <h3 className="filter-section__title">Çmimi (€)</h3>
            <PriceFilter
              minPrice={filters.minPrice}
              maxPrice={filters.maxPrice}
              ceiling={priceCeiling}
              step={priceStep}
              onChange={(minPrice, maxPrice) => onChange({ minPrice, maxPrice })}
            />
          </section>

          <section className="filter-section">
            <h3 className="filter-section__title">Gjendja</h3>
            <div className="filter-section__pills">
              <button
                className={`pill ${filters.condition === '' ? 'pill--active' : ''}`}
                onClick={() => onChange({ condition: '' })}
              >
                Të gjitha
              </button>
              {CONDITIONS.map((condition) => (
                <button
                  key={condition.id}
                  className={`pill ${filters.condition === condition.id ? 'pill--active' : ''}`}
                  onClick={() => onChange({ condition: condition.id })}
                >
                  {condition.label}
                </button>
              ))}
            </div>
          </section>

          {brands.length > 0 && (
            <section className="filter-section">
              <h3 className="filter-section__title">Marka</h3>
              {visibleBrands.map((brand) => (
                <Checkbox
                  key={brand}
                  label={brand}
                  checked={filters.brands.includes(brand)}
                  count={brandCounts[brand] || 0}
                  onChange={() => onChange({ brands: toggleInList(filters.brands, brand) })}
                />
              ))}
              {brands.length > VISIBLE_ITEMS && (
                <button className="filter-section__more" onClick={() => setShowAllBrands(!showAllBrands)}>
                  {showAllBrands ? '− Shiko më pak' : `+ Shiko të gjitha markat (${brands.length})`}
                </button>
              )}
            </section>
          )}

          <section className="filter-section">
            <h3 className="filter-section__title">Disponueshmëria</h3>
            <RadioOption
              name="stock"
              label="Të gjitha"
              checked={filters.stock === ''}
              onChange={() => onChange({ stock: '' })}
            />
            {STOCK_OPTIONS.map((option) => (
              <RadioOption
                key={option.id}
                name="stock"
                label={option.label}
                checked={filters.stock === option.id}
                count={stockCounts[option.id] || 0}
                onChange={() => onChange({ stock: option.id })}
              />
            ))}
          </section>

          <section className="filter-section">
            <h3 className="filter-section__title">Vlerësimi</h3>
            <RadioOption
              name="rating"
              label="Të gjitha"
              checked={filters.minRating === ''}
              onChange={() => onChange({ minRating: '' })}
            />
            {RATING_OPTIONS.map((option) => (
              <RadioOption
                key={option.value}
                name="rating"
                label={
                  <>
                    <Icon name="star" size={15} filled className="filter-radio__star" /> {option.label}
                  </>
                }
                checked={filters.minRating === option.value}
                count={ratingListings.filter((listing) => (listing.rating || 0) >= Number(option.value)).length}
                onChange={() => onChange({ minRating: option.value })}
              />
            ))}
          </section>

          <section className="filter-section">
            <h3 className="filter-section__title">Lokacioni</h3>
            <CitySelect value={filters.city} onChange={(city) => onChange({ city })} />
          </section>

          <section className="filter-section">
            <h3 className="filter-section__title">Lloji i shitësit</h3>
            {SELLER_TYPES.map((type) => (
              <Checkbox
                key={type.id}
                label={type.label}
                checked={filters.sellerTypes.includes(type.id)}
                onChange={() => onChange({ sellerTypes: toggleInList(filters.sellerTypes, type.id) })}
              />
            ))}
          </section>
        </div>

        {/* Vetëm në celular/tablet: filtrat aplikohen menjëherë, butoni thjesht mbyll panelin */}
        <div className="filter-sidebar__footer">
          <button className="btn btn--primary btn--block btn--lg" onClick={onClose}>
            Shfaq {formatNumber(resultCount)} rezultate
          </button>
        </div>
      </aside>
    </>
  );
}

export default FilterSidebar;
