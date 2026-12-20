import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { MarketContext } from '../../context/MarketContext';
import Avatar from '../../components/Avatar/Avatar';
import Icon from '../../components/Icon/Icon';
import StarRating from '../../components/StarRating/StarRating';
import { formatMonthYear } from '../../utils/format';
import './SellerCard.css';

// Kartela "Shitësi": të dhënat e shitësit, vlerësimi, statistikat dhe vendndodhja në hartë
function SellerCard({ seller, listing, isOwner }) {
  const { getSellerStats } = useContext(MarketContext);
  const stats = getSellerStats(seller);
  const location = listing.area ? `${listing.city}, ${listing.area}` : listing.city;
  // encodeURIComponent: përgatit tekstin që të vendoset në URL (hapësirat, shkronjat ë/ç)
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;

  // Shitësit demo kanë faqe profili; njoftimet e përdoruesit lidhen me faqen "Llogaria ime"
  const isDemoSeller = seller.id !== 'user';

  return (
    <section className="card seller-card">
      <h2 className="seller-card__title">Shitësi</h2>

      <div className="seller-card__person">
        <Avatar name={seller.name} src={seller.avatar} size={56} />
        <div>
          <p className="seller-card__name">
            {seller.name}
            {seller.verified && (
              <span className="verified-badge">
                <Icon name="check" size={13} strokeWidth={2.5} /> Verifikuar
              </span>
            )}
          </p>
          <p className="seller-card__since">Anëtar që nga {formatMonthYear(seller.memberSince, true)}</p>
        </div>
      </div>

      <div className="seller-card__rating">
        {stats.total > 0 ? (
          <>
            <StarRating rating={stats.average} size={17} />
            <strong>{stats.average.toFixed(1)}</strong>
            <span>({stats.total} recensione)</span>
          </>
        ) : (
          <span>Ende pa vlerësime</span>
        )}
      </div>

      {seller.sales !== undefined && (
        <dl className="seller-card__stats">
          <div>
            <dt>Shitje</dt>
            <dd>{seller.sales}</dd>
          </div>
          <div>
            <dt>Pozitive</dt>
            <dd>{seller.positivePercent}%</dd>
          </div>
          <div>
            <dt>Përgjigje</dt>
            <dd>{seller.responseTime}</dd>
          </div>
        </dl>
      )}

      {isDemoSeller && (
        <Link to={`/profili/${seller.id}`} className="btn btn--outline btn--block seller-card__profile">
          Shiko Profilin e Plotë
        </Link>
      )}
      {!isDemoSeller && isOwner && (
        <Link to="/llogaria" className="btn btn--outline btn--block seller-card__profile">
          Shiko Profilin Tënd
        </Link>
      )}

      <a href={mapUrl} target="_blank" rel="noreferrer" className="seller-card__map" title="Hape në Google Maps">
        <Icon name="mapPin" size={36} filled className="seller-card__pin" />
        <span className="seller-card__map-label">{location}</span>
      </a>
    </section>
  );
}

export default SellerCard;
