import { getInitials } from '../../utils/format';
import './Avatar.css';

// Fotoja e profilit. Nëse nuk ka foto, shfaqen inicialet (p.sh. "AK").
function Avatar({ name, src, size = 40, online = false }) {
  const style = { width: size, height: size, fontSize: Math.round(size * 0.36) };

  return (
    <span className="avatar" style={style}>
      {src ? <img src={src} alt={name} /> : getInitials(name)}
      {online && <span className="avatar__online" title="Online" />}
    </span>
  );
}

export default Avatar;
