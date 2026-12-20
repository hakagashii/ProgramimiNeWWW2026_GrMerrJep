import { Link } from 'react-router-dom';
import Logo from '../Logo/Logo';
import Icon from '../Icon/Icon';
import './Footer.css';

// Kolonat e linqeve në footer – të dhënat ndahen nga JSX dhe shfaqen me map()
const FOOTER_COLUMNS = [
  {
    title: 'Platforma',
    links: [
      { label: 'Si funksionon', to: '/info/si-funksionon' },
      { label: 'Posto njoftim', to: '/posto' },
      { label: 'Planet e çmimeve', to: '/info/planet-e-cmimeve' },
      { label: 'Siguria', to: '/info/siguria' },
    ],
  },
  {
    title: 'Kategoritë',
    links: [
      { label: 'Makina', to: '/kerko?kategoria=makina' },
      { label: 'Prona', to: '/kerko?kategoria=prona' },
      { label: 'Elektronikë', to: '/kerko?kategoria=elektronike' },
      { label: 'Veshje', to: '/kerko?kategoria=veshje' },
    ],
  },
  {
    title: 'Kompania',
    links: [
      { label: 'Rreth nesh', to: '/info/rreth-nesh' },
      { label: 'Blog', to: '/info/blog' },
      { label: 'Karriera', to: '/pune' },
      { label: 'Kontakti', to: '/info/kontakti' },
    ],
  },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>Platforma kryesore e reklamave të klasifikuara në Shqipëri. Shit &amp; blej shpejt, lehtë dhe falas.</p>
          <div className="footer__apps">
            <a className="footer__app" href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer">
              <Icon name="apple" size={26} filled strokeWidth={0} />
              <span>
                <small>Shkarko nga</small>
                App Store
              </span>
            </a>
            <a className="footer__app" href="https://play.google.com/store" target="_blank" rel="noreferrer">
              <Icon name="play" size={24} filled strokeWidth={0} />
              <span>
                <small>Shkarko nga</small>
                Google Play
              </span>
            </a>
          </div>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <div key={column.title} className="footer__column">
            <h3>{column.title}</h3>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container footer__bottom">
        <p>© 2026 MerrJep. Të gjitha të drejtat e rezervuara.</p>
      </div>
    </footer>
  );
}

export default Footer;
