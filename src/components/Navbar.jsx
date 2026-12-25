import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <h1 className="navbar-title">Overview</h1>

      <div className="navbar-user">
        <div className="navbar-avatar" aria-hidden="true">
          GB
        </div>
        <span className="navbar-user-name">Gautam Bajaj</span>
      </div>
    </header>
  );
}

export default Navbar;
