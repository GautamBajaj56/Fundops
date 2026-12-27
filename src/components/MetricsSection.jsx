import MetricCard from "./MetricCard";

export default function MetricsSection({ metrics }) {
  return (
    <>
      <section aria-label="Key metrics">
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
    </>
  );
}
