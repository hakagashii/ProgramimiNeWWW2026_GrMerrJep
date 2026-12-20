import Icon from '../../components/Icon/Icon';
import './FeaturesSection.css';

const FEATURES = [
  { icon: 'tag', title: '100% Falas', text: 'Zero komisione, zero tarifa të fshehura. Gjithmonë.' },
  { icon: 'zap', title: 'Shitje të Shpejta', text: 'Mesatarisht 48 orë për të shitur me MerrJep.' },
  { icon: 'users', title: 'Miliona Blerës', text: '480,000+ përdorues aktivë çdo muaj në platformë.' },
  { icon: 'shield', title: 'Siguri e Plotë', text: 'Sistemi i verifikimit dhe mbrojtja nga mashtrimet.' },
];

function FeaturesSection() {
  return (
    <section className="features">
      <div className="container features__grid">
        {FEATURES.map((feature) => (
          <article key={feature.title} className="feature-card">
            <span className="feature-card__icon">
              <Icon name={feature.icon} size={26} strokeWidth={1.8} />
            </span>
            <div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default FeaturesSection;
