import { Link } from 'react-router-dom';
import './Eee.css';

const subjects = [
  { name: 'Power Systems', icon: '⚡', path: '/courses/gate/eee/power-systems' },
  { name: 'Electrical Machines', icon: '🌀', path: '/courses/gate/eee/electrical-machines' },
  { name: 'Control Systems', icon: '🎛️', path: '/courses/gate/eee/control-systems' },
  { name: 'Analog Electronics', icon: '📻', path: '/courses/gate/eee/analog-electronics' },
  { name: 'Digital Electronics', icon: '💾', path: '/courses/gate/eee/digital-electronics' },
];

const Eee = () => {
  return (
    <div className="eee-wrapper">
      <div className="eee-nav">
        <Link to="/courses/gate" className="back-button">← Departments</Link>
        <Link to="/" className="home-button">🏠 Home</Link>
      </div>

      <h1 className="eee-heading">🔌 Electrical Engineering (EEE)</h1>
      <p className="eee-subtext">
        Welcome to the EEE section. Choose a subject to begin learning.
      </p>

      <div className="eee-grid">
        {subjects.map((subject) => (
          <Link to={subject.path} key={subject.name} className="eee-card">
            <span className="eee-icon">{subject.icon}</span>
            <h3>{subject.name}</h3>
            <p>Start learning</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Eee;
