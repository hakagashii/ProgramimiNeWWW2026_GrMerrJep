import { useContext } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { MarketContext } from '../../context/MarketContext';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import ProfileHeader from '../../components/ProfileHeader/ProfileHeader';
import Tabs from '../../components/Tabs/Tabs';
import ListingGrid from '../../components/ListingGrid/ListingGrid';
import EmptyState from '../../components/EmptyState/EmptyState';
import Icon from '../../components/Icon/Icon';
import MyListings from './MyListings';
import ConversationList from './ConversationList';
import SettingsForm from './SettingsForm';
import { formatMonthYear, formatNumber } from '../../utils/format';
import './AccountPage.css';

const TAB_IDS = ['njoftimet', 'ruajtura', 'mesazhet', 'cilesimet'];

// Faqja "Llogaria ime" (/llogaria?tab=...). Skeda aktive ruhet në URL,
// kështu linku i ♡ në header hap direkt "Të ruajturat".
function AccountPage() {
  const { user, logout } = useContext(AuthContext);
  const { listings, favorites, conversations, getListing, getSeller, deleteListing } = useContext(MarketContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  const tabParam = searchParams.get('tab');
  const activeTab = TAB_IDS.includes(tabParam) ? tabParam : 'njoftimet';
  const message = location.state && location.state.message;

  const myListings = listings.filter((listing) => listing.ownerEmail === user.email);
  // Të preferuarat ruajnë vetëm id-të; gjejmë njoftimet dhe heqim ato që nuk ekzistojnë më
  const savedListings = favorites.map((id) => getListing(id)).filter(Boolean);
  // Object.entries: { "13": [mesazhet] } -> [["13", [mesazhet]]]
  const conversationList = Object.entries(conversations)
    .map(([listingId, messages]) => {
      const listing = getListing(listingId);
      return listing && messages.length > 0
        ? { listing, seller: getSeller(listing), lastMessage: messages[messages.length - 1] }
        : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.lastMessage.time - a.lastMessage.time);
  const totalViews = myListings.reduce((sum, listing) => sum + listing.views, 0);

  const tabs = [
    { id: 'njoftimet', label: 'Njoftimet e mia', count: myListings.length },
    { id: 'ruajtura', label: 'Të ruajturat', count: savedListings.length },
    { id: 'mesazhet', label: 'Mesazhet', count: conversationList.length },
    { id: 'cilesimet', label: 'Cilësimet' },
  ];

  function handleDelete(listing) {
    if (window.confirm(`Ta fshij njoftimin "${listing.title}"?`)) {
      deleteListing(listing.id);
    }
  }

  function handleLogout() {
    navigate('/');
    logout();
  }

  const subtitle = [user.city, `Anëtar që nga ${formatMonthYear(user.memberSince)}`].filter(Boolean).join(' · ');

  return (
    <>
      <Header />
      <main className="account-page container">
        <ProfileHeader
          name={user.name}
          subtitle={subtitle}
          bio={user.bio}
          stats={[
            { label: 'Njoftime', value: myListings.length },
            { label: 'Të ruajtura', value: savedListings.length },
            { label: 'Biseda', value: conversationList.length },
            { label: 'Shikime', value: formatNumber(totalViews) },
          ]}
        >
          <Link to="/posto" className="btn btn--primary">
            <Icon name="plus" size={18} /> Posto Njoftim
          </Link>
          <button type="button" className="btn btn--outline" onClick={handleLogout}>
            <Icon name="logOut" size={18} /> Dil
          </button>
        </ProfileHeader>

        {message && (
          <div className="alert alert--success account-page__alert">
            <Icon name="check" size={18} strokeWidth={2.5} /> {message}
          </div>
        )}

        <Tabs tabs={tabs} activeTab={activeTab} onChange={(tab) => setSearchParams({ tab })} />

        <div className="account-page__content">
          {activeTab === 'njoftimet' && <MyListings listings={myListings} onDelete={handleDelete} />}

          {activeTab === 'ruajtura' &&
            (savedListings.length > 0 ? (
              <ListingGrid listings={savedListings} columns={4} />
            ) : (
              <EmptyState icon="heart" title="Nuk keni njoftime të ruajtura" text="Shtypni ♡ te një njoftim për ta ruajtur këtu.">
                <Link to="/kerko" className="btn btn--primary">
                  Shfleto njoftimet
                </Link>
              </EmptyState>
            ))}

          {activeTab === 'mesazhet' && <ConversationList conversations={conversationList} />}

          {activeTab === 'cilesimet' && <SettingsForm />}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default AccountPage;
