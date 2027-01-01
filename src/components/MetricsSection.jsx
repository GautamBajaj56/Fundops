import { useState } from 'react';
import MetricCard from './MetricCard.jsx';

function MetricsSection({ metrics }) {
  const [isVisible, setIsVisible] = useState(true);

  function handleToggle() {
    setIsVisible((currentVisibility) => !currentVisibility);
  }

  return (
    <>
      <button className="metrics-toggle" type="button" onClick={handleToggle}>
        {isVisible ? 'Hide metrics' : 'Show metrics'}
      </button>

      {isVisible && (
        <section className="metrics-grid" aria-label="Key metrics">
          {metrics.length > 0 ? (
            metrics.map((metric) => (
              <MetricCard
                key={metric.id}
                label={metric.label}
                value={metric.value}
              />
            ))
          ) : (
            <p>No metrics to display.</p>
          )}
        </section>
      )}
    </>
  );
}

export default MetricsSection;
