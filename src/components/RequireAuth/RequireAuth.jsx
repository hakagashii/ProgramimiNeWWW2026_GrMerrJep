import { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

// Mbron faqet që kërkojnë llogari (Posto Njoftim, Mesazhet, Llogaria).
// Nëse përdoruesi nuk është i kyçur, e dërgojmë te /hyr dhe ruajmë faqen ku donte të shkonte.
function RequireAuth({ children }) {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  if (!user) {
    return <Navigate to="/hyr" replace state={{ from: location.pathname + location.search }} />;
  }
  return children;
}

export default RequireAuth;
