import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="logo">StudySphere</div>
        <ul className="nav-links">
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/dashboard">Dashboard</NavLink></li>
          <li><NavLink to="/news">News</NavLink></li>
        </ul>
      </div>

      <div className="navbar-right">
        <span className="streak">🔥 Streak: 1 days</span>
        <NavLink to="/profile" className="profile-icon">👤</NavLink>

      </div>
    </nav>
  );
};

export default Navbar;
