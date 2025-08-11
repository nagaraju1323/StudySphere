import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleCoursesClick = (e) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/', { replace: false });
      // Delay scroll until after navigation
      setTimeout(() => {
        const section = document.getElementById('courses');
        if (section) section.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const section = document.getElementById('courses');
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="logo">StudySphere</div>
        <ul className="nav-links">
          <li>
            <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
              Home
            </NavLink>
          </li>
          <li>
            <a href="#courses" onClick={handleCoursesClick}>
              Courses
            </a>
          </li>
          <li>
            <NavLink to="/quiz" className={({ isActive }) => isActive ? 'active' : ''}>
              Quiz
            </NavLink>
          </li>
          <li>
            <NavLink to="/news" className={({ isActive }) => isActive ? 'active' : ''}>
              News
            </NavLink>
          </li>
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
