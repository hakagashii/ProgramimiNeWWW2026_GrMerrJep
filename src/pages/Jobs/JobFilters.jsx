import RangeSlider from '../../components/RangeSlider/RangeSlider';
import Checkbox from '../../components/Checkbox/Checkbox';
import { EXPERIENCE_LEVELS, INDUSTRIES } from '../../data/options';
import { SALARY_MIN, SALARY_MAX } from '../../utils/jobFilters';
import { formatNumber } from '../../utils/format';

// Paneli anësor i filtrave të punës: paga, eksperienca dhe industria.
// Këtu filtrat aplikohen menjëherë (pa buton "Apliko").
// industryCounts: { it: 6, marketing: 2, ... }
function JobFilters({ filters, industryCounts, onChange }) {
  const maxLabel = filters.salaryMax >= SALARY_MAX ? `${formatNumber(SALARY_MAX)}+` : formatNumber(filters.salaryMax);

  function toggleIndustry(id) {
    const industries = filters.industries.includes(id)
      ? filters.industries.filter((industry) => industry !== id)
      : [...filters.industries, id];
    onChange({ industries });
  }

  return (
    <>
      <section className="card job-filters__card">
        <h3>Paga Mujore</h3>
        <p className="job-filters__salary">
          {formatNumber(filters.salaryMin)} € — {maxLabel} €
        </p>
        <RangeSlider
          min={SALARY_MIN}
          max={SALARY_MAX}
          step={50}
          valueMin={filters.salaryMin}
          valueMax={filters.salaryMax}
          onChange={(salaryMin, salaryMax) => onChange({ salaryMin, salaryMax })}
          variant="outline"
        />
        <div className="job-filters__range-labels">
          <span>{formatNumber(SALARY_MIN)} €</span>
          <span>{formatNumber(SALARY_MAX)}+ €</span>
        </div>
      </section>

      <section className="card job-filters__card">
        <h3>Eksperienca</h3>
        <div role="radiogroup" aria-label="Eksperienca">
          {EXPERIENCE_LEVELS.map((level) => {
            const checked = filters.experience === level.id;
            return (
              <button
                type="button"
                key={level.id}
                role="radio"
                aria-checked={checked}
                className={`radio-option ${checked ? 'radio-option--checked' : ''}`}
                // Klikimi mbi opsionin e zgjedhur e heq zgjedhjen
                onClick={() => onChange({ experience: checked ? '' : level.id })}
              >
                <span className="radio-option__circle" />
                {level.label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="card job-filters__card">
        <h3>Industria</h3>
        {INDUSTRIES.map((industry) => (
          <Checkbox
            key={industry.id}
            label={industry.label}
            checked={filters.industries.includes(industry.id)}
            count={industryCounts[industry.id] || 0}
            onChange={() => toggleIndustry(industry.id)}
          />
        ))}
      </section>
    </>
  );
}

export default JobFilters;
