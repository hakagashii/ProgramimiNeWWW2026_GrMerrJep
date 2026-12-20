import { useContext, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import AuthLayout from './AuthLayout';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import Icon from '../../components/Icon/Icon';

// Faqja /hyr: një faqe me dy skeda – "Hyr" dhe "Regjistrohu"
function LoginPage() {
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const [mode, setMode] = useState('login'); // 'login' ose 'register'

  // Faqja ku donte të shkonte përdoruesi para se ta dërgonim këtu (nga RequireAuth)
  const state = location.state || {};
  const redirectTo = state.from || '/llogaria';

  // Sapo përdoruesi hyn (ose regjistrohet), e dërgojmë përpara
  if (user) {
    return <Navigate to={redirectTo} replace />;
  }

  const isLogin = mode === 'login';

  return (
    <AuthLayout>
      <div className="auth-switch" role="tablist">
        <button type="button" role="tab" aria-selected={isLogin} className={isLogin ? 'auth-switch__active' : ''} onClick={() => setMode('login')}>
          Hyr
        </button>
        <button type="button" role="tab" aria-selected={!isLogin} className={!isLogin ? 'auth-switch__active' : ''} onClick={() => setMode('register')}>
          Regjistrohu
        </button>
      </div>

      <h1 className="auth-title">{isLogin ? 'Mirë se u ktheve!' : 'Krijo llogarinë tënde'}</h1>
      <p className="auth-subtitle">
        {isLogin ? 'Hyr për të postuar njoftime dhe për t’u shkruar shitësve.' : 'Regjistrimi është falas dhe zgjat më pak se një minutë.'}
      </p>

      {state.message && (
        <div className="alert alert--success">
          <Icon name="check" size={18} strokeWidth={2.5} /> {state.message}
        </div>
      )}
      {state.from && !state.message && (
        <div className="alert alert--info">
          <Icon name="lock" size={17} /> Hyni në llogari për të vazhduar.
        </div>
      )}

      {isLogin ? <LoginForm /> : <RegisterForm />}

      <p className="auth-footer-text">
        {isLogin ? 'Nuk keni llogari? ' : 'Keni tashmë llogari? '}
        <button type="button" onClick={() => setMode(isLogin ? 'register' : 'login')}>
          {isLogin ? 'Regjistrohu' : 'Hyr'}
        </button>
      </p>
    </AuthLayout>
  );
}

export default LoginPage;
