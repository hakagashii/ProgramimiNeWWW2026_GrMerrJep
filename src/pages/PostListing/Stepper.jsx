import Icon from '../../components/Icon/Icon';

// Treguesi i hapave: 1 Kategoria — 2 Foto & Detajet — 3 Gjendja & Çmimi — 4 Publiko
// Hapat e përfunduar mund të klikohen për t'u kthyer mbrapa.
function Stepper({ steps, currentStep, onStepClick }) {
  return (
    <ol className="stepper">
      {steps.map((label, index) => {
        const number = index + 1;
        const isDone = number < currentStep;
        const isCurrent = number === currentStep;
        const status = isDone ? 'done' : isCurrent ? 'current' : 'upcoming';

        return (
          <li key={label} className={`stepper__step stepper__step--${status}`}>
            <button type="button" onClick={() => onStepClick(number)} disabled={!isDone} aria-current={isCurrent ? 'step' : undefined}>
              <span className="stepper__circle">{isDone ? <Icon name="check" size={16} strokeWidth={3} /> : number}</span>
              <span className="stepper__label">{label}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

export default Stepper;
