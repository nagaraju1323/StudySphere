import { Link } from 'react-router-dom';
import './Civil.css';

const subjects = [
  { name: 'Structural Engineering', icon: '🏛️', path: '/courses/gate/civil/structural' },
  { name: 'Geotechnical Engineering', icon: '⛏️', path: '/courses/gate/civil/geotech' },
  { name: 'Environmental Engineering', icon: '🌿', path: '/courses/gate/civil/environmental' },
  { name: 'Transportation Engineering', icon: '🚦', path: '/courses/gate/civil/transportation' },
  { name: 'Hydraulics', icon: '💧', path: '/courses/gate/civil/hydraulics' },
];

const Civil = () => {
  return (
    <div className="civil-wrapper">
      <div className="civil-nav">
        <Link to="/courses/gate" className="back-button">← Departments</Link>
        <Link to="/" className="home-button">🏠 Home</Link>
      </div>

      <h1 className="civil-heading">🏗️ Civil Engineering</h1>
      <p className="civil-subtext">
        Explore key subjects in Civil Engineering. Choose a topic to begin.
      </p>

      <div className="civil-grid">
        {subjects.map((subject) => (
          <Link to={subject.path} key={subject.name} className="civil-card">
            <span className="civil-icon">{subject.icon}</span>
            <h3>{subject.name}</h3>
            <p>Start learning</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Civil;
