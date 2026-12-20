import Icon from '../Icon/Icon';
import './Checkbox.css';

// Checkbox me stil sipas dizajnit. count: numri opsional në të djathtë (p.sh. 12,480)
function Checkbox({ label, checked, onChange, count, indent = false }) {
  return (
    <label className={`checkbox ${checked ? 'checkbox--checked' : ''} ${indent ? 'checkbox--indent' : ''}`}>
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="checkbox__box">{checked && <Icon name="check" size={13} strokeWidth={3.5} />}</span>
      <span className="checkbox__label">{label}</span>
      {count !== undefined && <span className="checkbox__count">{count.toLocaleString('en-US')}</span>}
    </label>
  );
}

export default Checkbox;
