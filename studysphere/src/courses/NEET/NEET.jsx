import { Link } from 'react-router-dom';
import './NEET.css';

const subjects = [
  { name: 'Biology', icon: '🧪', path: '/courses/NEET/biology' },
  { name: 'Physics', icon: '🔭', path: '/courses/NEET/phy' },
  { name: 'Chemistry', icon: '⚗️', path: '/courses/NEET/chem' },
];

const NEET = () => {
  return (
    <div className="neet-wrapper">
      <Link to="/" className="back-button">🏠 Back to Home</Link>

      <h1 className="neet-heading">🩺 NEET Preparation</h1>

      <div className="neet-grid">
        {subjects.map((subject) => (
          <Link to={subject.path} key={subject.name} className="neet-card">
            <span className="neet-icon">{subject.icon}</span>
            <h3>{subject.name}</h3>
            <p>Start learning</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default NEET;
