import { Link } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './NotFoundPage.css';

// Faqja 404: shfaqet për çdo adresë që nuk përputhet me asnjë Route (path="*")
function NotFoundPage() {
  return (
    <>
      <Header />
      <main className="not-found container">
        <p className="not-found__code">404</p>
        <h1>Faqja nuk u gjet</h1>
        <p>Adresa që kërkuat nuk ekziston ose është zhvendosur.</p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn--primary">
            Kthehu në kryefaqe
          </Link>
          <Link to="/kerko" className="btn btn--outline">
            Shfleto njoftimet
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default NotFoundPage;
