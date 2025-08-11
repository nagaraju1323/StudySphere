import { Link } from 'react-router-dom';
import './Mathematics.css';

const topics = [
  { name: 'Algebra', icon: '🔢', path: '/courses/jee/mathematics/algebra' },
  { name: 'Calculus', icon: '📈', path: '/courses/jee/mathematics/calculus' },
  { name: 'Trigonometry', icon: '📐', path: '/courses/jee/mathematics/trigonometry' },
  { name: 'Geometry', icon: '🧭', path: '/courses/jee/mathematics/geometry' },
  { name: 'Probability', icon: '🎲', path: '/courses/jee/mathematics/probability' },
];

const Mathematics = () => {
  return (
    <div className="math-wrapper">
      <Link to="/courses/jee_main" className="back-button">🔙 Back</Link>

      <h1 className="math-heading">📚 Mathematics</h1>
      <p className="math-subtext">
        Dive into JEE topics like Algebra, Calculus, Trigonometry, Geometry, and Probability.
      </p>

      <div className="math-grid">
        {topics.map((topic) => (
          <Link to={topic.path} key={topic.name} className="math-card">
            <span className="math-icon">{topic.icon}</span>
            <h3>{topic.name}</h3>
            <p>Start learning</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Mathematics;
