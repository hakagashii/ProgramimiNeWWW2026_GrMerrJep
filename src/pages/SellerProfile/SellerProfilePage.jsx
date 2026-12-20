import { useContext, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { MarketContext } from '../../context/MarketContext';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import ProfileHeader from '../../components/ProfileHeader/ProfileHeader';
import Tabs from '../../components/Tabs/Tabs';
import ListingGrid from '../../components/ListingGrid/ListingGrid';
import Loader from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';
import Icon from '../../components/Icon/Icon';
import ReviewsSection from './ReviewsSection';
import { formatMonthYear, formatNumber } from '../../utils/format';
import './SellerProfilePage.css';

// Profili publik i një shitësi: /profili/:sellerId
function SellerProfilePage() {
  const { sellerId } = useParams();
  const { user } = useContext(AuthContext);
  const { sellers, listings, loading, getSellerStats, getSellerReviews, addReview, isFollowing, toggleFollow } = useContext(MarketContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('njoftimet');
  const [showPhone, setShowPhone] = useState(false);

  const seller = sellers.find((item) => item.id === sellerId);

  if (loading || !seller) {
    return (
      <>
        <Header />
        <main className="seller-page container">
          {loading ? (
            <Loader />
          ) : (
            <EmptyState icon="user" title="Shitësi nuk u gjet">
              <Link to="/" className="btn btn--primary">
                Kthehu në kryefaqe
              </Link>
            </EmptyState>
          )}
        </main>
        <Footer />
      </>
    );
  }

  const sellerListings = listings.filter((listing) => listing.sellerId === seller.id);
  const stats = getSellerStats(seller);
  const reviews = getSellerReviews(seller);
  const following = isFollowing(seller.id);
  const sellerLocation = seller.area ? `${seller.city}, ${seller.area}` : seller.city;

  // Ndjekja kërkon llogari: nëse s'ka përdorues, e dërgojmë te /hyr
  function handleFollow() {
    if (!user) {
      navigate('/hyr', { state: { from: location.pathname } });
      return;
    }
    toggleFollow(seller.id);
  }

  return (
    <>
      <Header />
      <main className="seller-page container">
        <ProfileHeader
          name={seller.name}
          avatar={seller.avatar}
          verified={seller.verified}
          subtitle={`${seller.type === 'biznes' ? 'Biznes' : 'Shitës privat'} · ${sellerLocation} · Anëtar që nga ${formatMonthYear(seller.memberSince)}`}
          bio={seller.bio}
          stats={[
            { label: 'Njoftime aktive', value: sellerListings.length },
            { label: 'Vlerësimi', value: `${stats.average.toFixed(1)} ★` },
            { label: 'Shitje', value: formatNumber(seller.sales) },
            { label: 'Ndjekës', value: formatNumber(seller.followers + (following ? 1 : 0)) },
          ]}
        >
          <button type="button" className={`btn ${following ? 'btn--secondary' : 'btn--primary'}`} onClick={handleFollow}>
            <Icon name={following ? 'check' : 'plus'} size={18} /> {following ? 'Duke ndjekur' : 'Ndiq'}
          </button>
          {showPhone ? (
            <a href={`tel:${seller.phone.replaceAll(' ', '')}`} className="btn btn--outline">
              <Icon name="phone" size={18} /> {seller.phone}
            </a>
          ) : (
            <button type="button" className="btn btn--outline" onClick={() => setShowPhone(true)}>
              <Icon name="phone" size={18} /> Shfaq numrin
            </button>
          )}
        </ProfileHeader>

        <Tabs
          tabs={[
            { id: 'njoftimet', label: 'Njoftimet', count: sellerListings.length },
            { id: 'rishikimet', label: 'Rishikimet', count: stats.total },
          ]}
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        {activeTab === 'njoftimet' &&
          (sellerListings.length > 0 ? (
            <ListingGrid listings={sellerListings} columns={4} />
          ) : (
            <EmptyState icon="tag" title="Ky shitës nuk ka njoftime aktive" />
          ))}

        {activeTab === 'rishikimet' && (
          <ReviewsSection stats={stats} reviews={reviews} onAddReview={(review) => addReview(seller.id, review)} />
        )}
      </main>
      <Footer />
    </>
  );
}

export default SellerProfilePage;
