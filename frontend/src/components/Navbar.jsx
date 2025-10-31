import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">🪖 Military DB</div>
      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/units">Units</Link>
        <Link to="/personnel">Personnel</Link>
        <Link to="/equipment">Equipment</Link>
        <Link to="/maintenance">Maintenance</Link>
        <Link to="/resources">Resources</Link>
        <Link to="/training">Training</Link>
      </div>
    </nav>
  );
}
