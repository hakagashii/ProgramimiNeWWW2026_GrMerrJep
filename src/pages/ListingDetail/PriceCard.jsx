import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { MarketContext } from '../../context/MarketContext';
import Icon from '../../components/Icon/Icon';
import { formatPrice } from '../../utils/format';
import { isInStock } from '../../utils/listingFilters';
import './PriceCard.css';

// Kartela e çmimit me veprimet kryesore: telefono, dërgo mesazh, ruaj.
// Nëse njoftimi është i përdoruesit (isOwner), shfaqet butoni për ta fshirë.
function PriceCard({ listing, seller, isOwner, onDelete }) {
  const { isFavorite, toggleFavorite, updateListing } = useContext(MarketContext);
  const [showPhone, setShowPhone] = useState(false);

  const { id, price, oldPrice, negotiable } = listing;
  const saved = isFavorite(id);
  const discount = oldPrice ? Math.round((1 - price / oldPrice) * 100) : 0;
  const inStock = isInStock(listing);

  return (
    <div className="card price-card">
      <div className="price-card__prices">
        <span className="price-card__price">{formatPrice(price)}</span>
        {oldPrice && <s className="price-card__old">{formatPrice(oldPrice)}</s>}
        {discount > 0 && <span className="price-card__discount">-{discount}%</span>}
      </div>

      <p className={`price-card__note ${negotiable ? 'price-card__note--green' : ''}`}>
        {negotiable ? (
          <>
            <Icon name="check" size={15} strokeWidth={2.5} /> Çmim i negociueshëm — shitësi pranon oferta
          </>
        ) : (
          'Çmim fiks'
        )}
      </p>

      {!inStock && (
        <p className="price-card__stock">
          <Icon name="clock" size={16} /> Ky produkt është aktualisht jashtë stokut. Shkruajini shitësit për ta pyetur
          kur do të jetë sërish në dispozicion.
        </p>
      )}

      {isOwner ? (
        <div className="price-card__actions">
          <p className="price-card__owner">
            <Icon name="user" size={16} /> Ky është njoftimi juaj
          </p>
          <Link to="/llogaria?tab=mesazhet" className="btn btn--secondary btn--block btn--lg">
            <Icon name="message" size={20} /> Shiko mesazhet
          </Link>
          {/* Pronari e shënon produktin si të disponueshëm ose jo (ndikon te filtri "Disponueshmëria") */}
          <button type="button" className="btn btn--outline btn--block" onClick={() => updateListing(id, { inStock: !inStock })}>
            <Icon name={inStock ? 'x' : 'check'} size={18} /> {inStock ? 'Shëno jashtë stokut' : 'Shëno në stok'}
          </button>
          <button type="button" className="btn btn--danger-outline btn--block" onClick={onDelete}>
            <Icon name="trash" size={18} /> Fshi Njoftimin
          </button>
        </div>
      ) : (
        <div className="price-card__actions">
          {/* Klikimi i parë e shfaq numrin; i dyti e thërret (linku tel:) */}
          {showPhone ? (
            <a href={`tel:${seller.phone.replaceAll(' ', '')}`} className="btn btn--dark-red btn--block btn--lg">
              <Icon name="phone" size={20} /> {seller.phone}
            </a>
          ) : (
            <button type="button" className="btn btn--dark-red btn--block btn--lg" onClick={() => setShowPhone(true)}>
              <Icon name="phone" size={20} /> Telefono Shitësin
            </button>
          )}

          <Link to={`/biseda/${id}`} className="btn btn--secondary btn--block btn--lg">
            <Icon name="message" size={20} /> Dërgo Mesazh
          </Link>

          <button
            type="button"
            className={`btn btn--outline btn--block price-card__save ${saved ? 'price-card__save--active' : ''}`}
            onClick={() => toggleFavorite(id)}
            aria-pressed={saved}
          >
            <Icon name="heart" size={18} filled={saved} /> {saved ? 'Njoftimi u ruajt' : 'Ruaj Njoftimin'}
          </button>
        </div>
      )}
    </div>
  );
}

export default PriceCard;
