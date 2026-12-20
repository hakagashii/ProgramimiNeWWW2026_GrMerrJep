import SearchBar from '../../components/SearchBar/SearchBar';
import './Hero.css';

// Statistikat e platformës (tekst i dizajnit)
const STATS = [
  { value: '2.4M+', label: 'Njoftimet aktive' },
  { value: '480K+', label: 'Përdorues të regjistruar' },
  { value: '12K+', label: 'Shitje çdo ditë' },
];

function Hero() {
  return (
    <section className="hero">
      <div className="container hero__content">
        <span className="hero__badge">★ Platforma #1 Shqipëtare</span>
        <h1 className="hero__title">
          Gjej, Shit, Blej
          <span>Gjithçka këtu.</span>
        </h1>
        <p className="hero__subtitle">Miliona njoftimet reale. Zero komision. Vërteto vetë.</p>

        <div className="hero__search">
          <SearchBar variant="hero" />
        </div>

        <ul className="hero__stats">
          {STATS.map((stat) => (
            <li key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Hero;
