import { useContext, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MarketContext } from '../../context/MarketContext';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import ListingGrid from '../../components/ListingGrid/ListingGrid';
import Pagination from '../../components/Pagination/Pagination';
import Loader from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';
import Icon from '../../components/Icon/Icon';
import FilterBar from './FilterBar';
import FilterSidebar from './FilterSidebar';
import { SORT_OPTIONS } from '../../data/options';
import { getCategory } from '../../data/categories';
import { searchListings } from '../../utils/search';
import {
  EMPTY_FILTERS,
  readFiltersFromParams,
  filtersToParams,
  filterListings,
  sortListings,
  getActiveFilterChips,
} from '../../utils/listingFilters';
import { formatNumber } from '../../utils/format';
import './SearchPage.css';

const RESULTS_PER_PAGE = 12;

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { listings, loading, getSeller } = useContext(MarketContext);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filtrat lexohen nga URL-ja në çdo render – URL-ja është "burimi i vetëm i së vërtetës"
  const filters = readFiltersFromParams(searchParams);
  const category = getCategory(filters.category);
  const activeFilterCount = getActiveFilterChips(filters).length;

  // Ndryshimi i kërkimit ose i një filtri e kthen përdoruesin në faqen 1
  function updateFilters(changes) {
    setSearchParams(filtersToParams({ ...filters, page: 1, ...changes }));
  }

  // "Pastro të gjithë filtrat": teksti i kërkimit dhe renditja mbeten
  function clearFilters() {
    setSearchParams(filtersToParams({ ...EMPTY_FILTERS, query: filters.query, sort: filters.sort }));
  }

  function goToPage(page) {
    setSearchParams(filtersToParams({ ...filters, page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Rezultatet llogariten në 3 hapa:
  // 1) kërkimi me tekst  2) filtrat mbi rezultatet e kërkimit  3) renditja
  const searchResults = searchListings(listings, filters.query);
  const results = sortListings(filterListings(searchResults, filters, getSeller), filters.sort);

  // 4) faqja aktuale (12 njoftime për faqe)
  const totalPages = Math.ceil(results.length / RESULTS_PER_PAGE);
  const currentPage = Math.min(filters.page, Math.max(totalPages, 1));
  const pageResults = results.slice((currentPage - 1) * RESULTS_PER_PAGE, currentPage * RESULTS_PER_PAGE);

  // Mesazhi kur nuk ka rezultate, me butonat që ndihmojnë për të dalë nga kjo gjendje
  function renderEmptyState() {
    const queryText = filters.query ? `për "${filters.query}"` : '';
    let text = 'Nuk ka ende njoftime.';
    if (filters.query && activeFilterCount > 0) {
      text = `Ka ${formatNumber(searchResults.length)} njoftime ${queryText}, por asnjë nuk plotëson filtrat e zgjedhur. Provoni të hiqni disa filtra.`;
    } else if (activeFilterCount > 0) {
      text = 'Asnjë njoftim nuk plotëson filtrat e zgjedhur. Provoni të hiqni disa filtra.';
    } else if (filters.query) {
      text = 'Kontrolloni drejtshkrimin ose provoni një fjalë më të përgjithshme (p.sh. "telefon", "laptop", "biçikletë").';
    }

    return (
      <EmptyState title={`Nuk u gjet asnjë produkt ${queryText}`} text={text}>
        {activeFilterCount > 0 && (
          <button className="btn btn--primary" onClick={clearFilters}>
            Pastro të gjithë filtrat
          </button>
        )}
        {filters.query && (
          <button className="btn btn--outline" onClick={() => updateFilters({ query: '' })}>
            Pastro kërkimin
          </button>
        )}
      </EmptyState>
    );
  }

  function renderResults() {
    if (loading) return <Loader />;
    if (results.length === 0) return renderEmptyState();
    return (
      <>
        <ListingGrid listings={pageResults} columns={4} layout="title-first" />
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={goToPage} />
      </>
    );
  }

  return (
    <>
      <Header initialQuery={filters.query} initialCity={filters.city} />
      <FilterBar filters={filters} onChange={updateFilters} onClear={clearFilters} />

      <main className="search-page">
        <div className="container search-page__layout">
          <FilterSidebar
            filters={filters}
            listings={searchResults}
            getSeller={getSeller}
            resultCount={results.length}
            onChange={updateFilters}
            onClear={clearFilters}
            isOpen={showMobileFilters}
            onClose={() => setShowMobileFilters(false)}
          />

          <section className="search-page__results">
            <div className="search-page__toolbar">
              <p className="search-page__count" aria-live="polite">
                {formatNumber(results.length)} {results.length === 1 ? 'rezultat' : 'rezultate'}
                {filters.query && (
                  <>
                    {' '}për <strong>"{filters.query}"</strong>
                  </>
                )}
                {category && (
                  <>
                    {' '}në <strong>{category.name}</strong>
                  </>
                )}
              </p>

              <div className="search-page__tools">
                <button
                  className="btn btn--outline btn--sm search-page__filters-button"
                  onClick={() => setShowMobileFilters(true)}
                >
                  <Icon name="sliders" size={16} /> Filtrat
                  {activeFilterCount > 0 && <span className="search-page__filters-count">{activeFilterCount}</span>}
                </button>
                <label className="sort-select">
                  <span>Rendito:</span>
                  <select value={filters.sort} onChange={(e) => updateFilters({ sort: e.target.value })}>
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <Icon name="chevronDown" size={16} />
                </label>
              </div>
            </div>

            {renderResults()}
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default SearchPage;
