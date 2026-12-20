import Icon from '../../components/Icon/Icon';

// Një "chip" në shiritin e filtrave që hap një menu me opsione.
// label: teksti i chip-it; isActive: a ka filtër aktiv (chip-i ngjyroset dhe shfaqet × për ta hequr)
// options: [{ value, label }]; value: vlera e zgjedhur aktualisht; onClear: heq filtrin me një klikim
// isOpen/onToggle kontrollohen nga prindi (FilterBar), që të jetë e hapur vetëm një menu njëherësh.
function DropdownChip({ label, isActive, options, value, onSelect, onClear, isOpen, onToggle }) {
  return (
    <div className={`dropdown-chip ${isActive ? 'dropdown-chip--active' : ''}`}>
      <button
        type="button"
        className={`filter-chip ${isActive ? 'filter-chip--selected' : ''}`}
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        {label}
        <span className={`filter-chip__arrow ${isOpen ? 'filter-chip__arrow--up' : ''}`}>▾</span>
      </button>

      {/* Butoni × është veç chip-it (një <button> nuk mund të jetë brenda një tjetri) */}
      {isActive && (
        <button type="button" className="dropdown-chip__clear" onClick={onClear} aria-label={`Hiq filtrin ${label}`}>
          <Icon name="x" size={14} strokeWidth={2.5} />
        </button>
      )}

      {isOpen && (
        <ul className="dropdown-chip__menu">
          {options.map((option) => (
            <li key={option.label}>
              <button
                type="button"
                className={option.value === value ? 'dropdown-chip__option--active' : ''}
                onClick={() => onSelect(option.value)}
              >
                {option.label}
                {option.value === value && <Icon name="check" size={16} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default DropdownChip;
