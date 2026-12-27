import Sidebar from './components/Sidebar.jsx';
import Navbar from './components/Navbar.jsx';
import MetricCard from './components/MetricCard.jsx';

function App() {
  const metrics = [
    { id: 'open-tasks', label: 'Open tasks', value: 12 },
    { id: 'in-progress', label: 'In progress', value: 5 },
    { id: 'completed-today', label: 'Completed today', value: 8 },
  ];

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-main">
        <Navbar />
        <section className="dashboard-intro">
          <h2>Welcome back, Gautam</h2>
          <p>Here’s a quick look at your operations today.</p>
        </section>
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
      </main>
    </div>
  );
}

export default App;

