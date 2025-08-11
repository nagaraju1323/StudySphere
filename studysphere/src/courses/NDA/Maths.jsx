import { Link, useNavigate } from 'react-router-dom';
import './Maths.css';

const topics = [
  { name: 'Algebra', icon: '🔢', path: '/courses/jee/mathematics/algebra' },
  { name: 'Calculus', icon: '📈', path: '/courses/jee/mathematics/calculus' },
  { name: 'Trigonometry', icon: '📐', path: '/courses/jee/mathematics/trigonometry' },
  { name: 'Geometry', icon: '🧭', path: '/courses/jee/mathematics/geometry' },
  { name: 'Probability', icon: '🎲', path: '/courses/jee/mathematics/probability' },
];

const Maths = () => {
  const navigate = useNavigate();

  return (
    <div className="maths-wrapper">
      <button className="back-button" onClick={() => navigate(-1)}>← Back</button>
      <h2 className="maths-heading">📚 Mathematics Topics</h2>
      <div className="maths-grid">
        {topics.map((topic) => (
          <Link to={topic.path} key={topic.name} className="maths-card">
            <span className="maths-icon">{topic.icon}</span>
            <h3>{topic.name}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Maths;
