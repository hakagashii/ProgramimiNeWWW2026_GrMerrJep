import { Link } from 'react-router-dom';
import Icon from '../../components/Icon/Icon';
import EmptyState from '../../components/EmptyState/EmptyState';
import { formatPrice, formatNumber, timeAgoLong } from '../../utils/format';

// Skeda "Njoftimet e mia": lista e njoftimeve të postuara nga përdoruesi
function MyListings({ listings, onDelete }) {
  if (listings.length === 0) {
    return (
      <EmptyState icon="tag" title="Nuk keni ende njoftime" text="Postoni njoftimin e parë falas – zgjat vetëm pak minuta.">
        <Link to="/posto" className="btn btn--primary">
          <Icon name="plus" size={18} /> Posto Njoftim
        </Link>
      </EmptyState>
    );
  }

  return (
    <ul className="my-listings">
      {listings.map((listing) => (
        <li key={listing.id} className="card my-listing">
          <Link to={`/njoftim/${listing.id}`} className="my-listing__image">
            <img src={listing.images[0]} alt={listing.title} />
          </Link>
          <div className="my-listing__info">
            <Link to={`/njoftim/${listing.id}`} className="my-listing__title">
              {listing.title}
            </Link>
            <p className="my-listing__price">{formatPrice(listing.price)}</p>
            <p className="my-listing__meta">
              <span>
                <Icon name="mapPin" size={14} /> {listing.city}
              </span>
              <span>
                <Icon name="clock" size={14} /> {timeAgoLong(listing.postedAt)}
              </span>
              <span>
                <Icon name="eye" size={14} /> {formatNumber(listing.views)} shikime
              </span>
            </p>
          </div>
          <div className="my-listing__actions">
            <Link to={`/njoftim/${listing.id}`} className="btn btn--outline btn--sm">
              Shiko
            </Link>
            <button type="button" className="btn btn--danger-outline btn--sm" onClick={() => onDelete(listing)}>
              <Icon name="trash" size={15} /> Fshi
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default MyListings;
