import { useState } from 'react';
import Icon from '../../components/Icon/Icon';
import { CITIES } from '../../data/options';
import './JobsHero.css';

// Pjesa e kuqe në krye të faqes së punëve, me formularin e kërkimit.
// stats: numrat që shfaqen poshtë kërkimit; onSearch(query, city) thirret kur dërgohet formulari
function JobsHero({ stats, onSearch }) {
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(query.trim(), city);
  }

  return (
    <section className="jobs-hero">
      <div className="container jobs-hero__inner">
        <h1>Gjej Punën e Ëndrrave Tuaja</h1>
        <p className="jobs-hero__subtitle">Mundësi pune aktive nga kompanitë më të mira në Shqipëri e Kosovë</p>

        <form className="jobs-search" onSubmit={handleSubmit} role="search">
          <label className="jobs-search__query">
            <Icon name="search" size={22} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Kërko titullin e punës, kompaninë..."
              aria-label="Titulli i punës ose kompania"
            />
          </label>
          <label className="jobs-search__city">
            <Icon name="mapPin" size={18} filled />
            <select value={city} onChange={(e) => setCity(e.target.value)} aria-label="Qyteti">
              <option value="">Kudo</option>
              {CITIES.map((cityName) => (
                <option key={cityName} value={cityName}>
                  {cityName}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="jobs-search__button">
            Kërko Punë
          </button>
        </form>

        <ul className="jobs-hero__stats">
          {stats.map((stat) => (
            <li key={stat}>✦ {stat}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default JobsHero;
