import { Link } from 'react-router-dom';
import Icon from '../Icon/Icon';
import { formatPrice } from '../../utils/format';
import { getCategory } from '../../data/categories';

// Lista e sugjerimeve poshtë fushës së kërkimit.
// products: njoftimet më të përshtatshme; groups: [{ category, subcategory, count, link }]
// activeIndex: produkti i zgjedhur me shigjetat e tastierës; onPick: mbyll listën pas klikimit
function SearchSuggestions({ query, products, groups, total, activeIndex, allResultsLink, onPick }) {
  if (products.length === 0) {
    return (
      <div className="search-suggestions">
        <p className="search-suggestions__empty">
          Asnjë produkt për <strong>"{query}"</strong>. Provoni një fjalë tjetër.
        </p>
      </div>
    );
  }

  return (
    <div className="search-suggestions" id="search-suggestions" role="listbox">
      {/* Kërkimi brenda një nënkategorie, p.sh. "samsung" në Telefona (8) */}
      {groups.length > 0 && (
        <ul className="search-suggestions__groups">
          {groups.map((group) => (
            <li key={group.subcategory}>
              <Link to={group.link} onClick={onPick}>
                <Icon name="search" size={15} />
                <span>
                  <strong>{query}</strong> në {group.subcategory}
                  <small> · {getCategory(group.category)?.shortName}</small>
                </span>
                <span className="search-suggestions__count">{group.count}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <ul className="search-suggestions__products">
        {products.map((listing, index) => (
          <li key={listing.id}>
            <Link
              to={`/njoftim/${listing.id}`}
              onClick={onPick}
              className={index === activeIndex ? 'search-suggestions__product--active' : ''}
              role="option"
              aria-selected={index === activeIndex}
            >
              <img src={listing.images[0]} alt="" />
              <span className="search-suggestions__info">
                <span className="search-suggestions__title">{listing.title}</span>
                <span className="search-suggestions__meta">
                  {listing.subcategory} · {listing.city}
                </span>
              </span>
              <span className="search-suggestions__price">{formatPrice(listing.price)}</span>
            </Link>
          </li>
        ))}
      </ul>

      <Link to={allResultsLink} onClick={onPick} className="search-suggestions__all">
        Shiko të gjitha {total} rezultatet për "{query}"
        <Icon name="arrowRight" size={16} />
      </Link>
    </div>
  );
}

export default SearchSuggestions;
