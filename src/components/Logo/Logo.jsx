import { Link } from 'react-router-dom';
import './Logo.css';

// Logoja "MerrJep•". Në footer përdoret versioni i bardhë pa pikë (light).
function Logo({ light = false }) {
  return (
    <Link to="/" className={`logo ${light ? 'logo--light' : ''}`} aria-label="MerrJep – Kryefaqja">
      MerrJep
      {!light && <span className="logo__dot" />}
    </Link>
  );
}

export default Logo;
