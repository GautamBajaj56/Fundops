import Sidebar from './components/Sidebar.jsx';
import Navbar from './components/Navbar.jsx';
import MetricsSection from './components/MetricsSection.jsx';
import TaskList from './components/TaskList.jsx';
import DashboardPanel from './components/DashboardPanel.jsx';
import FundTable from './components/FundTable.jsx';

function App() {
  const metrics = [
    { id: 'open-tasks', label: 'Open tasks', value: 12 },
    { id: 'in-progress', label: 'In progress', value: 5 },
    { id: 'completed-today', label: 'Completed today', value: 8 },
  ];
  const tasks = [
    { id: 1, title: 'Review vendor contract', status: 'In progress' },
    { id: 2, title: 'Approve monthly invoice', status: 'Open' },
    { id: 3, title: 'Send onboarding documents', status: 'Completed' },
    { id: 4, title: 'Investigate missing receipt', status: 'Open' },
    { id: 5, title: 'Confirm wire instructions', status: 'In progress' },
    { id: 6, title: 'Reconcile bank statement', status: 'Completed' },
    { id: 7, title: 'Prepare quarterly report', status: 'Open' },
    { id: 8, title: 'Verify capital call totals', status: 'In progress' },
    { id: 9, title: 'Archive signed subscription agreement', status: 'Completed' },
  ];
  const funds = [
    {
      id: 'fund-i',
      name: 'Fund I',
      vintage: 2022,
      committedMinorUnits: 2_500_000_000,
      currency: 'INR',
      status: 'Investing',
    },
    {
      id: 'fund-ii',
      name: 'Fund II',
      vintage: 2024,
      committedMinorUnits: 1_750_000_000,
      currency: 'INR',
      status: 'Fundraising',
    },
    {
      id: 'seed-fund',
      name: 'Seed Fund',
      vintage: 2025,
      committedMinorUnits: 600_000_000,
      currency: 'INR',
      status: 'Investing',
    },
  ];
  function handlePrintFunds(){
    window.print();
  }

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-main">
        <Navbar />
        <div className="dashboard-content">
          <section className="dashboard-intro">
            <h2>Welcome back, Gautam</h2>
            <p>Here’s a quick look at your operations today.</p>
          </section>
          <DashboardPanel title="Key metrics">
            <MetricsSection metrics={metrics} />
          </DashboardPanel>
          <DashboardPanel title="Recent tasks">
            <TaskList tasks={tasks} />
          </DashboardPanel>
          <DashboardPanel title="Funds">
            <FundTable funds={funds} onPrint={handlePrintFunds} />
          </DashboardPanel>
        </div>
      </main>
    </div>
  );
}

export default App;

