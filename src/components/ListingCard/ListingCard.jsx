import { Link } from 'react-router-dom';
import Icon from '../Icon/Icon';
import Badge from '../Badge/Badge';
import FavoriteButton from '../FavoriteButton/FavoriteButton';
import { formatPrice, timeAgo } from '../../utils/format';
import { isInStock } from '../../utils/listingFilters';
import './ListingCard.css';

// Kartela e një njoftimi.
// layout: "price-first" (çmimi sipër titullit – faqja kryesore) ose "title-first" (faqja e kërkimit)
function ListingCard({ listing, layout = 'price-first' }) {
  const { id, title, price, oldPrice, city, postedAt, images, rating, ratingCount } = listing;
  const inStock = isInStock(listing);

  const titleElement = <h3 className="listing-card__title">{title}</h3>;

  return (
    <article className={`listing-card ${inStock ? '' : 'listing-card--sold-out'}`}>
      <Link to={`/njoftim/${id}`} className="listing-card__link">
        <div className="listing-card__image">
          <img src={images[0]} alt={title} loading="lazy" />
          <div className="listing-card__badge">
            <Badge listing={listing} />
          </div>
          {!inStock && <span className="listing-card__stock">Jashtë stokut</span>}
        </div>

        <div className="listing-card__body">
          {layout === 'title-first' && titleElement}
          <div className="listing-card__price-row">
            <p className="listing-card__price">
              {formatPrice(price)}
              {oldPrice && <s>{formatPrice(oldPrice)}</s>}
            </p>
            {/* Vlerësimi shfaqet vetëm kur produkti ka të paktën një vlerësim */}
            {ratingCount > 0 && (
              <span className="listing-card__rating" aria-label={`Vlerësimi ${rating} nga 5 (${ratingCount} vlerësime)`}>
                <Icon name="star" size={13} filled />
                {rating.toFixed(1)}
              </span>
            )}
          </div>
          {layout === 'price-first' && titleElement}

          <div className="listing-card__meta">
            <span className="listing-card__city">
              <Icon name="mapPin" size={15} />
              {city}
            </span>
            <span className="listing-card__time">{timeAgo(postedAt)}</span>
          </div>
        </div>
      </Link>

      {/* Butoni është jashtë <Link>-ut, që klikimi mbi ♡ të mos hapë njoftimin */}
      <FavoriteButton listingId={id} className="listing-card__favorite" />
    </article>
  );
}

export default ListingCard;
