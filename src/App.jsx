import Sidebar from './components/Sidebar.jsx';
import Navbar from './components/Navbar.jsx';
import MetricsSection from './components/MetricsSection.jsx';
import TaskList from './components/TaskList.jsx';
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
        <MetricsSection metrics={metrics}/>
        <TaskList tasks = {tasks}/>
        
      </main>
    </div>
  );
}

export default App;

