import './MetricCard.css';

function MetricCard({ label, value }) {
  return (
    <article className="metric-card">
      <p className="metric-card-label">{label}</p>
      <p className="metric-card-value">{value}</p>
    </article>
  );
}

export default MetricCard;
