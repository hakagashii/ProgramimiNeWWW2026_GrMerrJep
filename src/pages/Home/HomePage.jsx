import { useContext } from 'react';
import { MarketContext } from '../../context/MarketContext';
import Header from '../../components/Header/Header';
import CategoryNav from '../../components/CategoryNav/CategoryNav';
import Footer from '../../components/Footer/Footer';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import ListingGrid from '../../components/ListingGrid/ListingGrid';
import Loader from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';
import Hero from './Hero';
import CategoryGrid from './CategoryGrid';
import PromoBanner from './PromoBanner';
import FeaturesSection from './FeaturesSection';
import './HomePage.css';

function HomePage() {
  const { listings, loading, error } = useContext(MarketContext);

  const premiumListings = listings.filter((listing) => listing.premium).slice(0, 3);

  // 10 njoftimet më të reja (filter() kthen array të ri, ndaj sort() nuk ndryshon listën origjinale)
  const recentListings = listings
    .filter((listing) => !listing.premium)
    .sort((a, b) => b.postedAt - a.postedAt)
    .slice(0, 10);

  // Përmbajtja e seksioneve varet nga gjendja e ngarkimit (renderim i kushtëzuar)
  function renderListings(items, columns) {
    if (loading) return <Loader />;
    if (error) {
      return (
        <EmptyState icon="x" title="Të dhënat nuk u ngarkuan" text={error}>
          <button className="btn btn--primary" onClick={() => window.location.reload()}>
            Provo përsëri
          </button>
        </EmptyState>
      );
    }
    return <ListingGrid listings={items} columns={columns} />;
  }

  return (
    <>
      <Header />
      <CategoryNav />
      <main>
        <Hero />
        <CategoryGrid />

        <section className="home-section">
          <div className="container">
            <SectionHeader title="Njoftimet" highlight="Premium" linkTo="/kerko?premium=1" />
            {renderListings(premiumListings, 3)}
          </div>
        </section>

        <PromoBanner />

        <section className="home-section">
          <div className="container">
            <SectionHeader title="Shtuara" highlight="së fundi" linkTo="/kerko?rendit=te-rejat" />
            {renderListings(recentListings, 5)}
          </div>
        </section>

        <FeaturesSection />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
