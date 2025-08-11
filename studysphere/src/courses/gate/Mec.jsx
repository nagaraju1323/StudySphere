import { Link } from 'react-router-dom';
import './Mec.css';

const subjects = [
  { name: 'Thermodynamics', icon: '🔥', path: '/courses/gate/mec/thermodynamics' },
  { name: 'Theory of Machines', icon: '⚙️', path: '/courses/gate/mec/machines' },
  { name: 'Machine Design', icon: '📐', path: '/courses/gate/mec/design' },
  { name: 'Fluid Mechanics', icon: '💨', path: '/courses/gate/mec/fluid' },
  { name: 'Production Engineering', icon: '🏭', path: '/courses/gate/mec/production' },
];

const Mec = () => {
  return (
    <div className="mec-wrapper">
      <div className="mec-nav">
        <Link to="/courses/gate" className="back-button">← Departments</Link>
        <Link to="/" className="home-button">🏠 Home</Link>
      </div>

      <h1 className="mec-heading">🛠️ Mechanical Engineering</h1>
      <p className="mec-subtext">
        Welcome to the MEC section. Choose a subject to begin learning.
      </p>

      <div className="mec-grid">
        {subjects.map((subject) => (
          <Link to={subject.path} key={subject.name} className="mec-card">
            <span className="mec-icon">{subject.icon}</span>
            <h3>{subject.name}</h3>
            <p>Start learning</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Mec;
