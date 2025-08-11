import { Link } from 'react-router-dom';
import './Chemistry.css';

const topics = [
  { name: 'Organic Chemistry', icon: '🧪', path: '/courses/neet/chemistry/organic' },
  { name: 'Inorganic Chemistry', icon: '🧱', path: '/courses/neet/chemistry/inorganic' },
  { name: 'Physical Chemistry', icon: '⚛️', path: '/courses/neet/chemistry/physical' },
  { name: 'Atomic Structure', icon: '🔬', path: '/courses/neet/chemistry/atomic-structure' },
  { name: 'Chemical Bonding', icon: '🔗', path: '/courses/neet/chemistry/chemical-bonding' },
];

const Chemistry = () => {
  return (
    <div className="chem-wrapper">
      <Link to="/courses/jee_main" className="back-button">🔙 Back</Link>

      <h1 className="chem-heading">🧬 Chemistry</h1>
      <p className="chem-subtext">
        Explore NEET topics like Organic, Inorganic, Physical Chemistry, Atomic Structure, and Chemical Bonding.
      </p>

      <div className="chem-grid">
        {topics.map((topic) => (
          <Link to={topic.path} key={topic.name} className="chem-card">
            <span className="chem-icon">{topic.icon}</span>
            <h3>{topic.name}</h3>
            <p>Start learning</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Chemistry;
