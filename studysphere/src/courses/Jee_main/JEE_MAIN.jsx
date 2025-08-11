import { Link } from 'react-router-dom';
import './JEE_MAIN.css';

const departments = [
  { name: 'Physics', icon: '📘', path: '/courses/Jee_main/Physics' },
  { name: 'Chemistry', icon: '📗', path: '/courses/Jee_main/Chemistry' },
  { name: 'Mathematics', icon: '📙', path: '/courses/Jee_main/Mathematics' },
];

const JEE_MAIN = () => {
  return (
    <div className="jee-wrapper">
      <Link to="/" className="home-button">🏠 Home</Link>

      <h1 className="jee-heading">📚 JEE Main Departments</h1>
      <p className="jee-subtext">
        Choose a subject to begin your engineering entrance preparation.
      </p>

      <div className="jee-grid">
        {departments.map((dept) => (
          <Link to={dept.path} key={dept.name} className="jee-card">
            <span className="jee-icon">{dept.icon}</span>
            <h3>{dept.name}</h3>
            <p>Start learning</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default JEE_MAIN;
