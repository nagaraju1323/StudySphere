import { Link } from 'react-router-dom';
import './Biology.css';

const topics = [
  { name: 'Botany', icon: '🌿', path: '/courses/neet/biology/botany' },
  { name: 'Zoology', icon: '🦓', path: '/courses/neet/biology/zoology' },
  { name: 'Human Physiology', icon: '🫀', path: '/courses/neet/biology/physiology' },
  { name: 'Genetics', icon: '🧬', path: '/courses/neet/biology/genetics' },
  { name: 'Ecology', icon: '🌎', path: '/courses/neet/biology/ecology' },
];

const Biology = () => {
  return (
    <div className="biology-wrapper">
      <Link to="/courses/neet" className="back-button">🔙 Back</Link>

      <h1 className="biology-heading">🧪 Biology</h1>
      <p className="biology-subtext">
        Explore topics like Botany, Zoology, Human Physiology, Genetics, and Ecology.
      </p>

      <div className="biology-grid">
        {topics.map((topic) => (
          <Link to={topic.path} key={topic.name} className="biology-card">
            <span className="biology-icon">{topic.icon}</span>
            <h3>{topic.name}</h3>
            <p>Start learning</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Biology;
