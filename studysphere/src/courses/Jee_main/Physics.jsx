import { Link } from 'react-router-dom';
import './Physics.css';

const topics = [
  { name: 'Mechanics', icon: '⚙️', path: '/courses/jee/physics/mechanics' },
  { name: 'Thermodynamics', icon: '🔥', path: '/courses/jee/physics/thermodynamics' },
  { name: 'Electrostatics', icon: '⚡', path: '/courses/jee/physics/electrostatics' },
  { name: 'Optics', icon: '🔍', path: '/courses/jee/physics/optics' },
  { name: 'Modern Physics', icon: '🧪', path: '/courses/jee/physics/modern-physics' },
];

const Physics = () => {
  return (
    <div className="physics-wrapper">
      {/* Back button now links to JEE Main preparation page */}
      <Link to="/courses/jee_main" className="back-button">🔙 Back</Link>

      <h1 className="physics-heading">🔭 Physics</h1>
      <p className="physics-subtext">
        Explore JEE topics like Mechanics, Thermodynamics, Electrostatics, Optics, and Modern Physics.
      </p>

      <div className="physics-grid">
        {topics.map((topic) => (
          <Link to={topic.path} key={topic.name} className="physics-card">
            <span className="physics-icon">{topic.icon}</span>
            <h3>{topic.name}</h3>
            <p>Start learning</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Physics;
