import { Link } from 'react-router-dom';
import './Breadcrumb.css';

// Shtegu i navigimit: Kryefaqja › Elektronikë › Telefona › iPhone 14 Pro Max
// items: [{ label, to }] – elementi i fundit nuk ka "to" (faqja aktuale)
function Breadcrumb({ items }) {
  return (
    <nav className="breadcrumb" aria-label="Shtegu i navigimit">
      <ol className="container breadcrumb__list">
        {items.map((item, index) => (
          <li key={item.label}>
            {item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
            {index < items.length - 1 && <span className="breadcrumb__separator">›</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default Breadcrumb;
