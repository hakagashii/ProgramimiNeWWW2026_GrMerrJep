import { JOB_TYPES, INDUSTRIES, JOB_SORT_OPTIONS } from '../../data/options';
import Icon from '../../components/Icon/Icon';

// Industritë që kanë emër të shkurtër shfaqen si chip në shiritin e filtrave
const INDUSTRY_CHIPS = INDUSTRIES.filter((industry) => industry.chip);

// Shiriti "Filtro:" me llojin e punës, industritë dhe renditjen
function JobFilterBar({ filters, sort, onChange, onSortChange, onReset }) {
  const showAll = filters.type === '' && filters.industries.length === 0;

  function toggleIndustry(id) {
    const industries = filters.industries.includes(id)
      ? filters.industries.filter((industry) => industry !== id)
      : [...filters.industries, id];
    onChange({ industries });
  }

  return (
    <div className="job-filter-bar">
      <div className="container job-filter-bar__inner">
        <div className="job-filter-bar__chips">
          <span className="job-filter-bar__label">Filtro:</span>
          <button type="button" className={`job-chip ${showAll ? 'job-chip--active' : ''}`} onClick={onReset}>
            Të gjitha
          </button>
          {JOB_TYPES.map((type) => (
            <button
              type="button"
              key={type.id}
              className={`job-chip ${filters.type === type.id ? 'job-chip--active' : ''}`}
              onClick={() => onChange({ type: filters.type === type.id ? '' : type.id })}
            >
              {type.label}
            </button>
          ))}
          <span className="job-filter-bar__divider" />
          {INDUSTRY_CHIPS.map((industry) => (
            <button
              type="button"
              key={industry.id}
              className={`job-chip ${filters.industries.includes(industry.id) ? 'job-chip--active' : ''}`}
              onClick={() => toggleIndustry(industry.id)}
            >
              {industry.chip}
            </button>
          ))}
        </div>

        <label className="job-sort">
          <span>Rendito:</span>
          <span className="job-sort__select">
            <select value={sort} onChange={(e) => onSortChange(e.target.value)}>
              {JOB_SORT_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
            <Icon name="chevronDown" size={16} />
          </span>
        </label>
      </div>
    </div>
  );
}

export default JobFilterBar;
