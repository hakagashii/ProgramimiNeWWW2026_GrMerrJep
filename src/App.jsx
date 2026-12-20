import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import RequireAuth from './components/RequireAuth/RequireAuth';
import HomePage from './pages/Home/HomePage';
import SearchPage from './pages/Search/SearchPage';
import ListingDetailPage from './pages/ListingDetail/ListingDetailPage';
import PostListingPage from './pages/PostListing/PostListingPage';
import ChatPage from './pages/Chat/ChatPage';
import JobsPage from './pages/Jobs/JobsPage';
import LoginPage from './pages/Auth/LoginPage';
import ForgotPasswordPage from './pages/Auth/ForgotPasswordPage';
import AccountPage from './pages/Account/AccountPage';
import SellerProfilePage from './pages/SellerProfile/SellerProfilePage';
import InfoPage from './pages/Info/InfoPage';
import NotFoundPage from './pages/NotFound/NotFoundPage';

// App përcakton vetëm rrugët (routes): cila faqe shfaqet për secilën adresë.
function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/kerko" element={<SearchPage />} />
        <Route path="/njoftim/:id" element={<ListingDetailPage />} />
        <Route path="/pune" element={<JobsPage />} />
        <Route path="/profili/:sellerId" element={<SellerProfilePage />} />
        <Route path="/info/:slug" element={<InfoPage />} />
        <Route path="/hyr" element={<LoginPage />} />
        <Route path="/rivendos-fjalekalimin" element={<ForgotPasswordPage />} />

        {/* Faqet që kërkojnë llogari */}
        <Route path="/posto" element={<RequireAuth><PostListingPage /></RequireAuth>} />
        <Route path="/biseda/:listingId" element={<RequireAuth><ChatPage /></RequireAuth>} />
        <Route path="/llogaria" element={<RequireAuth><AccountPage /></RequireAuth>} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
