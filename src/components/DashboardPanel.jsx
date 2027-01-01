import './DashboardPanel.css';

function DashboardPanel({ title, children }) {
  return (
    <section className="dashboard-panel">
      <h2 className="dashboard-panel-title">{title}</h2>
      {children}
    </section>
  );
}

export default DashboardPanel;
