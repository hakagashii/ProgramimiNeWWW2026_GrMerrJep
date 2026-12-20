import { Link } from 'react-router-dom';
import Icon from '../Icon/Icon';
import './SectionHeader.css';

// Titulli i një seksioni, p.sh. "Shtuara së fundi" me linkun "Shiko të gjitha →"
function SectionHeader({ title, highlight, linkTo, linkLabel = 'Shiko të gjitha' }) {
  return (
    <div className="section-header">
      <h2 className="section-title">
        {title} <span>{highlight}</span>
      </h2>
      {linkTo && (
        <Link to={linkTo} className="section-header__link">
          {linkLabel} <Icon name="arrowRight" size={16} />
        </Link>
      )}
    </div>
  );
}

export default SectionHeader;
