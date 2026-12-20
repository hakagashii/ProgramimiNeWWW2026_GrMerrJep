import { useState, useRef } from 'react';
import Icon from '../Icon/Icon';
import useClickOutside from '../../hooks/useClickOutside';
import { CITIES } from '../../data/options';
import { normalizeText } from '../../utils/format';
import './CitySelect.css';

// Zgjedhja e qytetit me kërkim: shkruan "dur" dhe shfaqet "Durrës".
function CitySelect({ value, onChange, placeholder = 'Kërko qytet...', hasError = false, id }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef(null); // referencë te elementi DOM, për të njohur klikimet jashtë tij

  useClickOutside(containerRef, () => setIsOpen(false));

  const matchingCities = CITIES.filter((city) => normalizeText(city).includes(normalizeText(search)));

  function chooseCity(city) {
    onChange(city);
    setSearch('');
    setIsOpen(false);
  }

  return (
    <div className="city-select" ref={containerRef}>
      <div className={`city-select__control ${hasError ? 'city-select__control--error' : ''}`}>
        <span className="city-select__dot" />
        <input
          id={id}
          value={isOpen ? search : value}
          placeholder={value || placeholder}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setSearch(e.target.value);
            setIsOpen(true);
          }}
          autoComplete="off"
        />
        {value && (
          <button type="button" className="city-select__clear" onClick={() => chooseCity('')} aria-label="Pastro qytetin">
            <Icon name="x" size={15} />
          </button>
        )}
        <button type="button" className="city-select__toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Shfaq qytetet">
          <Icon name="chevronDown" size={18} />
        </button>
      </div>

      {isOpen && (
        <ul className="city-select__menu" role="listbox">
          {matchingCities.map((city) => (
            <li key={city}>
              <button
                type="button"
                className={city === value ? 'city-select__option--selected' : ''}
                onClick={() => chooseCity(city)}
              >
                {city}
              </button>
            </li>
          ))}
          {matchingCities.length === 0 && <li className="city-select__empty">Asnjë qytet nuk u gjet</li>}
        </ul>
      )}
    </div>
  );
}

export default CitySelect;
