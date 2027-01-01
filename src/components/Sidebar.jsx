import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-logo">FundOps</h2>

      <nav className="sidebar-nav">
        <ul>
          <li>
            <a href="/" className="active" aria-current="page">
              Overview
            </a>
          </li>

          <li>
            <a href="/tasks">Tasks</a>
          </li>

          <li>
            <a href="/reports">Reports</a>
          </li>

          <li>
            <a href="/settings">Settings</a>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
