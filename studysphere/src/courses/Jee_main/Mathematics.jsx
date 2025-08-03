import { Link } from 'react-router-dom';

const Mathematics = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Mathematics</h2>
      <ul>
        <li><Link to="/courses/jee/mathematics/algebra">🔢 Algebra</Link></li>
        <li><Link to="/courses/jee/mathematics/calculus">📈 Calculus</Link></li>
        <li><Link to="/courses/jee/mathematics/trigonometry">📐 Trigonometry</Link></li>
        <li><Link to="/courses/jee/mathematics/geometry">🧭 Geometry</Link></li>
        <li><Link to="/courses/jee/mathematics/probability">🎲 Probability</Link></li>
      </ul>
    </div>
  );
};

export default Mathematics;
