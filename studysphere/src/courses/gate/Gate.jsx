import { Link } from 'react-router-dom';
import './Gate.css';

const departments = [
  { name: 'CSE', icon: '💻', path: '/courses/gate/Cse' },
  { name: 'ECE', icon: '📡', path: '/courses/gate/Ece' },
  { name: 'MECH', icon: '⚙️', path: '/courses/gate/Mec' },
  { name: 'CIVIL', icon: '🏗️', path: '/courses/gate/Civil' },
  { name: 'EEE', icon: '🔌', path: '/courses/gate/Eee' },
  { name: 'AIML', icon: '🤖', path: '/courses/gate/Aiml' },
];

const Gate = () => {
  return (
    <div className="gate-container">
      <div className="gate-nav">
        <Link to="/" className="home-button">🏠 Home</Link>
      </div>

      <div className="gate-header">
        <h1>🎓 GATE Departments</h1>
        <p>Select your department to begin your GATE preparation.</p>
      </div>

      <div className="gate-grid">
        {departments.map((dept) => (
          <Link to={dept.path} key={dept.name} className="gate-card">
            <span className="gate-icon">{dept.icon}</span>
            <h3>{dept.name}</h3>
            <p>Explore courses</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Gate;
