import { Link } from 'react-router-dom';
import './Ece.css';

const subjects = [
  { name: 'Signals & Systems', icon: '📶', path: '/courses/gate/ece/signals' },
  { name: 'Communication Systems', icon: '📡', path: '/courses/gate/ece/communication' },
  { name: 'Electromagnetics', icon: '🧲', path: '/courses/gate/ece/electromagnetics' },
  { name: 'Analog Circuits', icon: '📻', path: '/courses/gate/ece/analog' },
  { name: 'Digital Circuits', icon: '💾', path: '/courses/gate/ece/digital' },
];

const Ece = () => {
  return (
    <div className="ece-wrapper">
      <div className="ece-nav">
        <Link to="/courses/gate" className="back-button">← Departments</Link>
        <Link to="/" className="home-button">🏠 Home</Link>
      </div>

      <h1 className="ece-heading">📡 Electronics & Communication (ECE)</h1>
      <p className="ece-subtext">
        Welcome to the ECE section. Choose a subject to begin learning.
      </p>

      <div className="ece-grid">
        {subjects.map((subject) => (
          <Link to={subject.path} key={subject.name} className="ece-card">
            <span className="ece-icon">{subject.icon}</span>
            <h3>{subject.name}</h3>
            <p>Start learning</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Ece;
