import { useState, useEffect } from 'react';
import RangeSlider from '../../components/RangeSlider/RangeSlider';

const APPLY_DELAY = 600; // ms pritje pasi përdoruesi ndalon së shkruari ose së lëvizuri slider-in

// "abc", "-5" -> "" (pa kufi); "199.6" -> "200"
function cleanPrice(value) {
  const number = Number(value);
  if (value === '' || Number.isNaN(number) || number < 0) return '';
  return String(Math.round(number));
}

// Filtri i çmimit: dy fusha (min/max) dhe slider.
// Vlerat ruhen përkohësisht në state, dhe aplikohen vetë pas një pauze të shkurtër
// (që rezultatet të mos rifreskohen pas çdo shkronje të shtypur).
function PriceFilter({ minPrice, maxPrice, ceiling, step, onChange }) {
  const [min, setMin] = useState(minPrice);
  const [max, setMax] = useState(maxPrice);

  // Kur filtri ndryshon nga jashtë (p.sh. hiqet me × lart), përditësojmë edhe fushat
  useEffect(() => {
    setMin(minPrice);
    setMax(maxPrice);
  }, [minPrice, maxPrice]);

  function applyPrice() {
    let newMin = cleanPrice(min);
    let newMax = cleanPrice(max);
    // Nëse minimumi është më i madh se maksimumi, i ndërrojmë vendet
    if (newMin !== '' && newMax !== '' && Number(newMin) > Number(newMax)) {
      [newMin, newMax] = [newMax, newMin];
    }
    if (newMin !== minPrice || newMax !== maxPrice) {
      onChange(newMin, newMax);
    } else {
      // vlera e pavlefshme (p.sh. "-5"): fushat kthehen te filtri aktual
      setMin(minPrice);
      setMax(maxPrice);
    }
  }

  // Aplikimi automatik: çdo ndryshim nis një kohëmatës; nëse vjen ndryshim tjetër para se të mbarojë,
  // funksioni "cleanup" e anulon kohëmatësin e vjetër. Kështu filtri aplikohet vetëm pas pauzës.
  useEffect(() => {
    if (min === minPrice && max === maxPrice) return; // asgjë e re për të aplikuar
    const timer = setTimeout(applyPrice, APPLY_DELAY);
    return () => clearTimeout(timer);
  });

  // Enter në fushë e aplikon menjëherë
  function handleKeyDown(event) {
    if (event.key === 'Enter') applyPrice();
  }

  function handleSliderChange(newMin, newMax) {
    setMin(newMin <= 0 ? '' : String(newMin));
    setMax(newMax >= ceiling ? '' : String(newMax));
  }

  const sliderMin = Math.min(Number(min) || 0, ceiling);
  const sliderMax = max === '' ? ceiling : Math.min(Number(max) || 0, ceiling);

  return (
    <div>
      <div className="price-inputs">
        <input
          className="form-input"
          type="number"
          min="0"
          placeholder="0"
          value={min}
          onChange={(event) => setMin(event.target.value)}
          onBlur={applyPrice}
          onKeyDown={handleKeyDown}
          aria-label="Çmimi minimal"
        />
        <span className="price-inputs__dash">—</span>
        <input
          className="form-input"
          type="number"
          min="0"
          placeholder={String(ceiling)}
          value={max}
          onChange={(event) => setMax(event.target.value)}
          onBlur={applyPrice}
          onKeyDown={handleKeyDown}
          aria-label="Çmimi maksimal"
        />
      </div>
      <RangeSlider
        min={0}
        max={ceiling}
        step={step}
        valueMin={sliderMin}
        valueMax={Math.max(sliderMax, sliderMin)}
        onChange={handleSliderChange}
      />
    </div>
  );
}

export default PriceFilter;
