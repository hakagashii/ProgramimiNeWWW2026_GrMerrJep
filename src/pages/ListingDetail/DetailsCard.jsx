import './DetailsCard.css';

// Ndan listën në grupe me nga 2 elemente: [a, b, c, d] -> [[a, b], [c, d]]
// (në çdo rresht të tabelës shfaqen dy detaje)
function groupInPairs(items) {
  const rows = [];
  for (let i = 0; i < items.length; i += 2) {
    rows.push(items.slice(i, i + 2));
  }
  return rows;
}

// "Detajet e Njoftimit" (tabela) dhe "Përshkrimi"
function DetailsCard({ listing }) {
  const rows = groupInPairs(listing.details);
  // Paragrafët e përshkrimit ndahen me një rresht bosh
  const paragraphs = listing.description.split('\n\n');

  return (
    <section className="card details-card">
      <h2 className="details-card__title">Detajet e Njoftimit</h2>

      <dl className="details-table">
        {rows.map((row) => (
          <div className="details-table__row" key={row[0].label}>
            {row.map((detail) => (
              <div className="details-table__item" key={detail.label}>
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </div>
        ))}
      </dl>

      <h2 className="details-card__subtitle">Përshkrimi</h2>
      <div className="details-card__description">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}

export default DetailsCard;
