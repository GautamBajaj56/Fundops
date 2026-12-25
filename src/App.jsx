import Sidebar from './components/Sidebar.jsx';
import Navbar from './components/Navbar.jsx';

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-main">
        <Navbar />
      </main>
    </div>
  );
}

export default App;

