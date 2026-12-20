import ListingCard from '../ListingCard/ListingCard';
import './ListingGrid.css';

// Rrjeti (grid) i kartelave. Çdo njoftim shfaqet me map() dhe ka "key" unik (id-në).
function ListingGrid({ listings, columns = 4, layout = 'price-first' }) {
  return (
    <div className={`listing-grid listing-grid--${columns}`}>
      {listings.map((listing) => (
        <ListingCard key={listing.id} listing={listing} layout={layout} />
      ))}
    </div>
  );
}

export default ListingGrid;
