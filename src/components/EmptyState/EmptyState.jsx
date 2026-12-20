import Icon from '../Icon/Icon';
import './EmptyState.css';

// Mesazh kur nuk ka të dhëna (p.sh. "Nuk u gjet asnjë rezultat").
// children: butonat/linqet opsionale poshtë tekstit
function EmptyState({ icon = 'search', title, text, children }) {
  return (
    <div className="empty-state">
      <span className="empty-state__icon">
        <Icon name={icon} size={28} />
      </span>
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {children && <div className="empty-state__actions">{children}</div>}
    </div>
  );
}

export default EmptyState;
