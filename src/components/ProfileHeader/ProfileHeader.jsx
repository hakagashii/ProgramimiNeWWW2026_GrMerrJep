import Avatar from '../Avatar/Avatar';
import Icon from '../Icon/Icon';
import './ProfileHeader.css';

// Koka e profilit (e përbashkët për "Llogaria ime" dhe profilin publik të shitësit).
// stats: [{ value, label }], children: butonat e veprimeve (p.sh. "Ndiq" ose "Ndrysho Profilin")
function ProfileHeader({ name, avatar, verified, subtitle, bio, stats, children }) {
  return (
    <section className="profile-header card">
      <div className="profile-header__cover" />
      <div className="profile-header__content">
        <div className="profile-header__avatar">
          <Avatar name={name} src={avatar} size={96} />
        </div>

        <div className="profile-header__info">
          <h1>
            {name}
            {verified && (
              <span className="profile-header__verified">
                <Icon name="check" size={14} strokeWidth={3} /> Verifikuar
              </span>
            )}
          </h1>
          <p className="profile-header__subtitle">{subtitle}</p>
          {bio && <p className="profile-header__bio">{bio}</p>}
        </div>

        <div className="profile-header__actions">{children}</div>
      </div>

      <dl className="profile-header__stats">
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default ProfileHeader;
