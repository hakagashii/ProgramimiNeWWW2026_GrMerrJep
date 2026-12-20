import './RangeSlider.css';

// Slider me dy doreza (min dhe max), i ndërtuar me dy <input type="range"> mbi njëri-tjetrin.
// variant: "filled" (doreza të kuqe – kërkimi) ose "outline" (doreza të bardha – punët)
function RangeSlider({ min, max, step = 1, valueMin, valueMax, onChange, variant = 'filled' }) {
  // Pozicioni i dorezave në përqindje, për të ngjyrosur pjesën mes tyre
  const leftPercent = ((valueMin - min) / (max - min)) * 100;
  const rightPercent = ((valueMax - min) / (max - min)) * 100;

  function handleMinChange(event) {
    const newMin = Math.min(Number(event.target.value), valueMax - step); // min s'mund të kalojë max
    onChange(newMin, valueMax);
  }

  function handleMaxChange(event) {
    const newMax = Math.max(Number(event.target.value), valueMin + step);
    onChange(valueMin, newMax);
  }

  return (
    <div className={`range-slider range-slider--${variant}`}>
      <div className="range-slider__track" />
      <div className="range-slider__range" style={{ left: `${leftPercent}%`, width: `${rightPercent - leftPercent}%` }} />
      <input type="range" min={min} max={max} step={step} value={valueMin} onChange={handleMinChange} aria-label="Vlera minimale" />
      <input type="range" min={min} max={max} step={step} value={valueMax} onChange={handleMaxChange} aria-label="Vlera maksimale" />
    </div>
  );
}

export default RangeSlider;
