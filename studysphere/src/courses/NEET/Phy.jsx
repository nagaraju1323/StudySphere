import { Link } from 'react-router-dom';
import './Phy.css';

const topics = [
  { name: 'Mechanics', icon: '⚙️', path: '/courses/neet/physics/mechanics' },
  { name: 'Thermodynamics', icon: '🔥', path: '/courses/neet/physics/thermodynamics' },
  { name: 'Electrostatics', icon: '⚡', path: '/courses/neet/physics/electrostatics' },
  { name: 'Optics', icon: '🔍', path: '/courses/neet/physics/optics' },
  { name: 'Modern Physics', icon: '🧪', path: '/courses/neet/physics/modern-physics' },
];

const Phy = () => {
  return (
    <div className="physics-wrapper">
      <Link to="/courses/neet" className="back-button">🔙 Back</Link>

      <h1 className="physics-heading">🔭 Physics</h1>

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

export default Phy;
