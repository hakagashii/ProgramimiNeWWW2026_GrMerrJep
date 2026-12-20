import { Link } from 'react-router-dom';
import Logo from '../../components/Logo/Logo';
import Icon from '../../components/Icon/Icon';
import './AuthLayout.css';

const BENEFITS = [
  { icon: 'tag', text: 'Posto njoftime falas, pa komision' },
  { icon: 'message', text: 'Bisedo direkt me shitësit' },
  { icon: 'heart', text: 'Ruaj njoftimet që të pëlqejnë' },
];

// Struktura e përbashkët e faqeve "Hyr", "Regjistrohu" dhe "Rivendos fjalëkalimin".
// children: formulari që shfaqet në të djathtë
function AuthLayout({ children }) {
  return (
    <div className="auth-page">
      <header className="auth-page__header">
        <Logo />
        <Link to="/" className="auth-page__home">
          <Icon name="arrowLeft" size={17} /> Kryefaqja
        </Link>
      </header>

      <main className="auth-page__main">
        <div className="auth-box">
          <aside className="auth-box__intro">
            <h2>
              Gjej, Shit, Blej. <span>Gjithçka këtu.</span>
            </h2>
            <p>Bashkohu me mijëra përdorues që blejnë dhe shesin çdo ditë në MerrJep.</p>
            <ul>
              {BENEFITS.map((benefit) => (
                <li key={benefit.text}>
                  <span className="auth-box__icon">
                    <Icon name={benefit.icon} size={18} />
                  </span>
                  {benefit.text}
                </li>
              ))}
            </ul>
          </aside>

          <section className="auth-box__form">{children}</section>
        </div>
      </main>
    </div>
  );
}

export default AuthLayout;
