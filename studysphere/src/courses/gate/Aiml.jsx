import { Link } from 'react-router-dom';
import './Aiml.css';

const subjects = [
  { name: 'Machine Learning', icon: '🧠', path: '/courses/gate/aiml/machine-learning' },
  { name: 'Deep Learning', icon: '🕸️', path: '/courses/gate/aiml/deep-learning' },
  { name: 'Natural Language Processing', icon: '🗣️', path: '/courses/gate/aiml/nlp' },
  { name: 'Computer Vision', icon: '👁️', path: '/courses/gate/aiml/computer-vision' },
  { name: 'AI Ethics', icon: '⚖️', path: '/courses/gate/aiml/ethics' },
];

const Aiml = () => {
  return (
    <div className="aiml-wrapper">
      <div className="aiml-nav">
        <Link to="/courses/gate" className="back-button">← Departments</Link>
        <Link to="/" className="home-button">🏠 Home</Link>
      </div>

      <h1 className="aiml-heading">🤖 Artificial Intelligence & Machine Learning</h1>
      <p className="aiml-subtext">
        Welcome to the AIML section. Choose a subject to begin learning.
      </p>

      <div className="aiml-grid">
        {subjects.map((subject) => (
          <Link to={subject.path} key={subject.name} className="aiml-card">
            <span className="aiml-icon">{subject.icon}</span>
            <h3>{subject.name}</h3>
            <p>Start learning</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Aiml;
