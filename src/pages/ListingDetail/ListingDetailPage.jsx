import { useContext } from 'react';
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom';
import { MarketContext } from '../../context/MarketContext';
import { AuthContext } from '../../context/AuthContext';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import Loader from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';
import Icon from '../../components/Icon/Icon';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import ListingGrid from '../../components/ListingGrid/ListingGrid';
import Gallery from './Gallery';
import PriceCard from './PriceCard';
import DetailsCard from './DetailsCard';
import SellerCard from './SellerCard';
import { getCategory } from '../../data/categories';
import { formatNumber, timeAgoLong } from '../../utils/format';
import { isInStock } from '../../utils/listingFilters';
import StarRating from '../../components/StarRating/StarRating';
import './ListingDetailPage.css';

// Njoftimet e ngjashme: e njëjta nënkategori, renditur sipas çmimit më të afërt
function getSimilarListings(listings, listing) {
  return listings
    .filter((other) => other.id !== listing.id && other.subcategory === listing.subcategory)
    .sort((a, b) => Math.abs(a.price - listing.price) - Math.abs(b.price - listing.price))
    .slice(0, 4);
}

function ListingDetailPage() {
  const { id } = useParams(); // id-ja nga URL-ja: /njoftim/:id
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const { listings, loading, getListing, getSeller, deleteListing } = useContext(MarketContext);

  const listing = getListing(id);

  if (loading || !listing) {
    return (
      <>
        <Header search="compact" />
        <main className="listing-detail container">
          {loading ? (
            <Loader />
          ) : (
            <EmptyState icon="search" title="Njoftimi nuk u gjet" text="Mund të jetë fshirë ose linku është i pasaktë.">
              <Link to="/kerko" className="btn btn--primary">
                Shiko njoftimet
              </Link>
            </EmptyState>
          )}
        </main>
        <Footer />
      </>
    );
  }

  const seller = getSeller(listing);
  const category = getCategory(listing.category);
  const isOwner = Boolean(user && listing.ownerEmail === user.email);
  const inStock = isInStock(listing);
  const justPublished = location.state && location.state.published;
  const similarListings = getSimilarListings(listings, listing);

  const breadcrumb = [
    { label: 'Kryefaqja', to: '/' },
    { label: category.shortName, to: `/kerko?kategoria=${category.id}` },
    { label: listing.subcategory, to: `/kerko?kategoria=${category.id}&nenkategoria=${encodeURIComponent(listing.subcategory)}` },
    { label: listing.model || listing.title },
  ];

  function handleDelete() {
    // window.confirm: dritare e shfletuesit me "OK" / "Cancel"
    if (window.confirm('A jeni i sigurt që doni ta fshini këtë njoftim?')) {
      deleteListing(listing.id);
      navigate('/llogaria?tab=njoftimet', { state: { message: 'Njoftimi u fshi me sukses.' } });
    }
  }

  return (
    <>
      <Header search="compact" />
      <Breadcrumb items={breadcrumb} />

      <main className="listing-detail container">
        {justPublished && (
          <div className="alert alert--success">
            <Icon name="check" size={18} strokeWidth={2.5} /> Njoftimi juaj u publikua me sukses! Tani është i dukshëm për të gjithë.
          </div>
        )}

        <div className="listing-detail__top">
          {/* key: kur kalojmë te një njoftim tjetër, galeria fillon nga foto e parë */}
          <Gallery key={listing.id} listing={listing} />

          <div className="listing-detail__side">
            <div className="card listing-summary">
              <h1 className="listing-summary__title">{listing.title}</h1>
              <div className="listing-summary__status">
                {listing.ratingCount > 0 ? (
                  <span className="listing-summary__rating">
                    <StarRating rating={listing.rating} size={16} />
                    <strong>{listing.rating.toFixed(1)}</strong>
                    <span>({formatNumber(listing.ratingCount)} vlerësime)</span>
                  </span>
                ) : (
                  <span className="listing-summary__rating">Ende pa vlerësime</span>
                )}
                <span className={`listing-summary__stock ${inStock ? '' : 'listing-summary__stock--out'}`}>
                  {inStock ? 'Në stok' : 'Jashtë stokut'}
                </span>
              </div>
              <ul className="listing-summary__meta">
                <li>
                  <Icon name="mapPin" size={17} className="listing-summary__pin" />
                  {listing.area ? `${listing.city}, ${listing.area}` : listing.city}
                </li>
                <li>
                  <Icon name="clock" size={16} />
                  {timeAgoLong(listing.postedAt)}
                </li>
                <li>
                  <Icon name="eye" size={17} />
                  {formatNumber(listing.views)} shikime
                </li>
              </ul>
            </div>

            <PriceCard listing={listing} seller={seller} isOwner={isOwner} onDelete={handleDelete} />
          </div>
        </div>

        <div className="listing-detail__bottom">
          <DetailsCard listing={listing} />
          <SellerCard seller={seller} listing={listing} isOwner={isOwner} />
        </div>

        {similarListings.length > 0 && (
          <section className="listing-detail__similar">
            <SectionHeader title="Njoftime" highlight="të Ngjashme" />
            <ListingGrid listings={similarListings} columns={4} />
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}

export default ListingDetailPage;
