import { Link } from 'react-router-dom';
import Icon from '../../components/Icon/Icon';
import './PromoBanner.css';

// Banneri i kuq "Posto njoftimin tënd falas sot!"
function PromoBanner() {
  return (
    <section className="container">
      <div className="promo-banner">
        <div>
          <h2 className="promo-banner__title">
            Posto njoftimin tënd falas sot! <Icon name="trendingUp" size={26} />
          </h2>
          <p className="promo-banner__text">Mbi 480,000 blerës të mundshëm — 0 komisione, 0 tarifa të fshehura.</p>
        </div>
        <Link to="/posto" className="btn btn--white btn--pill promo-banner__button">
          Posto Tani
        </Link>
      </div>
    </section>
  );
}

export default PromoBanner;
