import { createContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

// Context-i i autentikimit: kush është i kyçur dhe funksionet hyr / regjistrohu / dil.
// (Si "FavoriteContext" te libri, kapitulli 11.6.3 – Context Provider)
export const AuthContext = createContext();

// Llogari demo që mund të përdoret menjëherë gjatë prezantimit
const DEMO_USER = {
  name: 'Elvir Gashi',
  email: 'demo@merrjep.com',
  password: 'Demo1234',
  phone: '+383 44 123 456',
  city: 'Prishtinë',
  bio: 'Student në Prishtinë. Blej dhe shes elektronikë.',
  memberSince: '2025-09-01',
};

export function AuthProvider({ children }) {
  // Lista e përdoruesve të regjistruar dhe email-i i përdoruesit të kyçur ruhen në localStorage.
  // Shënim: në një aplikacion real këto ruhen në server dhe fjalëkalimet enkriptohen.
  const [users, setUsers] = useLocalStorage('merrjep-users', [DEMO_USER]);
  const [currentEmail, setCurrentEmail] = useLocalStorage('merrjep-session', null);

  const user = users.find((u) => u.email === currentEmail) || null;

  // Kthen tekstin e gabimit, ose '' nëse gjithçka shkoi mirë
  function login(email, password) {
    const found = users.find((u) => u.email === email.trim().toLowerCase() && u.password === password);
    if (!found) return 'Email-i ose fjalëkalimi është i pasaktë.';
    setCurrentEmail(found.email);
    return '';
  }

  function register({ name, email, phone, password }) {
    const cleanEmail = email.trim().toLowerCase();
    if (users.some((u) => u.email === cleanEmail)) {
      return 'Ekziston tashmë një llogari me këtë email.';
    }
    const newUser = {
      name: name.trim(),
      email: cleanEmail,
      phone: phone.trim(),
      password,
      city: '',
      bio: '',
      memberSince: new Date().toISOString(),
    };
    setUsers([...users, newUser]);
    setCurrentEmail(cleanEmail);
    return '';
  }

  function logout() {
    setCurrentEmail(null);
  }

  // Ndryshon të dhënat e përdoruesit të kyçur (emri, telefoni, qyteti, bio)
  function updateUser(changes) {
    setUsers(users.map((u) => (u.email === user.email ? { ...u, ...changes } : u)));
  }

  function emailExists(email) {
    return users.some((u) => u.email === email.trim().toLowerCase());
  }

  function resetPassword(email, newPassword) {
    const cleanEmail = email.trim().toLowerCase();
    setUsers(users.map((u) => (u.email === cleanEmail ? { ...u, password: newPassword } : u)));
  }

  const value = { user, login, register, logout, updateUser, emailExists, resetPassword };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
