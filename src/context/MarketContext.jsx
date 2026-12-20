import { createContext, useContext } from 'react';
import { AuthContext } from './AuthContext';
import useFetch from '../hooks/useFetch';
import useLocalStorage from '../hooks/useLocalStorage';
import { minutesAgoToTimestamp } from '../utils/format';

// Context-i i tregut: njoftimet, shitësit, të preferuarat, bisedat dhe rishikimet.
// Çdo komponent mund t'i lexojë me useContext(MarketContext), pa i kaluar props nga prindi në fëmijë.
export const MarketContext = createContext();

// Bisedat ruhen për secilin përdorues veç: { "email": { idNjoftimi: [mesazhet] } }.
// Bisedë shembull (nga dizajni i chat-it) e llogarisë demo për njoftimin "iPhone 14 Pro Max" (id "13")
const DEMO_CONVERSATIONS = {
  'demo@merrjep.com': {
    13: [
    { id: 1, sender: 'me', text: 'Përshëndetje! A është ende e disponueshme?', time: minutesAgoToTimestamp(50) },
    { id: 2, sender: 'seller', text: 'Po, e disponueshme akoma. Çfarë dëshironi të dini?', time: minutesAgoToTimestamp(45) },
    { id: 3, sender: 'me', text: 'Sa është gjendja e baterisë? Ka gërvishtje ekrani?', time: minutesAgoToTimestamp(40) },
    { id: 4, sender: 'seller', text: 'Bateria 100%, ekrani si i ri. Nuk ka asnjë dëmtim.', time: minutesAgoToTimestamp(38) },
    { id: 5, sender: 'me', text: 'A mund ta shoh telefonin sot pasdite?', time: minutesAgoToTimestamp(30) },
    ],
  },
};

export function MarketProvider({ children }) {
  const { user } = useContext(AuthContext);

  // 1) Të dhënat demo merren nga skedarët JSON te folderi public/api me fetch()
  const listingsRequest = useFetch('/api/listings.json');
  const sellersRequest = useFetch('/api/sellers.json');

  // 2) Të dhënat që krijon përdoruesi ruhen në localStorage
  const [myListings, setMyListings] = useLocalStorage('merrjep-my-listings', []);
  const [favorites, setFavorites] = useLocalStorage('merrjep-favorites', []);
  const [allConversations, setAllConversations] = useLocalStorage('merrjep-conversations', DEMO_CONVERSATIONS);
  const [userReviews, setUserReviews] = useLocalStorage('merrjep-reviews', {});
  const [following, setFollowing] = useLocalStorage('merrjep-following', []);

  // Njoftimet demo kanë "minutesAgo"; i kthejmë në datë reale (postedAt)
  const demoListings = (listingsRequest.data || []).map((listing) => ({
    ...listing,
    postedAt: minutesAgoToTimestamp(listing.minutesAgo),
  }));

  // Njoftimet e përdoruesit dalin të parat
  const listings = [...myListings, ...demoListings];
  const sellers = sellersRequest.data || [];
  const loading = listingsRequest.loading || sellersRequest.loading;
  const error = listingsRequest.error || sellersRequest.error;

  // ---------- Njoftimet ----------
  function getListing(id) {
    return listings.find((listing) => listing.id === id);
  }

  function addListing(listing) {
    setMyListings([listing, ...myListings]);
  }

  // Ndryshon disa fusha të një njoftimi të përdoruesit, p.sh. updateListing(id, { inStock: false })
  function updateListing(id, changes) {
    setMyListings(myListings.map((listing) => (listing.id === id ? { ...listing, ...changes } : listing)));
  }

  function deleteListing(id) {
    setMyListings(myListings.filter((listing) => listing.id !== id));
    setFavorites(favorites.filter((favoriteId) => favoriteId !== id));
  }

  // ---------- Shitësit ----------
  // Njoftimet e përdoruesit e kanë shitësin brenda tyre (listing.seller),
  // ato demo kanë vetëm sellerId që e kërkojmë te lista e shitësve.
  function getSeller(listing) {
    return listing.seller || sellers.find((seller) => seller.id === listing.sellerId);
  }

  function getSellerReviews(seller) {
    return [...(userReviews[seller.id] || []), ...(seller.reviews || [])];
  }

  // Llogarit mesataren e vlerësimit nga numri i yjeve (5★, 4★, ...) plus rishikimet e reja
  function getSellerStats(seller) {
    const breakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0, ...seller.ratingBreakdown };
    (userReviews[seller.id] || []).forEach((review) => {
      breakdown[review.rating] += 1;
    });
    const total = Object.values(breakdown).reduce((sum, count) => sum + count, 0);
    const starsSum = Object.entries(breakdown).reduce((sum, [stars, count]) => sum + Number(stars) * count, 0);
    return { breakdown, total, average: total > 0 ? starsSum / total : 0 };
  }

  function addReview(sellerId, review) {
    const sellerReviews = userReviews[sellerId] || [];
    setUserReviews({ ...userReviews, [sellerId]: [review, ...sellerReviews] });
  }

  function isFollowing(sellerId) {
    return following.includes(sellerId);
  }

  function toggleFollow(sellerId) {
    setFollowing(isFollowing(sellerId) ? following.filter((id) => id !== sellerId) : [...following, sellerId]);
  }

  // ---------- Të preferuarat ----------
  function isFavorite(id) {
    return favorites.includes(id);
  }

  function toggleFavorite(id) {
    setFavorites(isFavorite(id) ? favorites.filter((favoriteId) => favoriteId !== id) : [...favorites, id]);
  }

  // ---------- Bisedat ----------
  // Bisedat e përdoruesit të kyçur (bosh nëse askush nuk është i kyçur)
  const conversations = user ? allConversations[user.email] || {} : {};

  // Përdorim formën setAllConversations(prev => ...) sepse ky funksion thirret edhe
  // nga setTimeout (përgjigjja automatike) – kështu marrim gjithmonë vlerën më të fundit.
  function sendMessage(listingId, text, sender) {
    if (!user) return;
    const email = user.email;
    const message = { id: Date.now() + Math.random(), sender, text, time: Date.now() };
    setAllConversations((prev) => {
      const userConversations = prev[email] || {};
      const messages = userConversations[listingId] || [];
      return { ...prev, [email]: { ...userConversations, [listingId]: [...messages, message] } };
    });
  }

  const value = {
    listings,
    sellers,
    loading,
    error,
    getListing,
    addListing,
    updateListing,
    deleteListing,
    getSeller,
    getSellerReviews,
    getSellerStats,
    addReview,
    isFollowing,
    toggleFollow,
    favorites,
    isFavorite,
    toggleFavorite,
    conversations,
    sendMessage,
  };

  return <MarketContext.Provider value={value}>{children}</MarketContext.Provider>;
}
