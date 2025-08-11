import { Link } from 'react-router-dom';
import './NDA.css';

const NDA = () => {
  const subjects = [
    { name: 'Mathematics', icon: '➗', path: '/courses/NDA/Maths' },
    { name: 'General Ability', icon: '🧠', path: '/courses/NDA/GAT' },
  ];

  return (
    <div className="nda-container">
      <div className="nda-nav">
        <Link to="/" className="home-button">🏠 Home</Link>
      </div>

      <div className="nda-header">
        <h1>🪖 National Defence Academy</h1>
        <p>Explore subjects to begin your NDA journey.</p>
      </div>

      <div className="nda-grid">
        {subjects.map((subject) => (
          <Link to={subject.path} key={subject.name} className="nda-card">
            <span className="nda-icon">{subject.icon}</span>
            <h3>{subject.name}</h3>
            <p>Start learning</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default NDA;
