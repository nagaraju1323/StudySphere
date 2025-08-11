import { Link, useNavigate } from 'react-router-dom';
import './GAT.css';

const gatTopics = [
  { name: 'Verbal Ability', icon: '🗣️', path: '/courses/gate/gat/verbal' },
  { name: 'Quantitative Aptitude', icon: '➕', path: '/courses/gate/gat/quantitative' },
  { name: 'Logical Reasoning', icon: '🧩', path: '/courses/gate/gat/logical-reasoning' },
  { name: 'Data Interpretation', icon: '📊', path: '/courses/gate/gat/data-interpretation' },
  { name: 'Numerical Analysis', icon: '🔢', path: '/courses/gate/gat/numerical-analysis' },
];

const GAT = () => {
  const navigate = useNavigate();

  return (
    <div className="gat-wrapper">
      <button className="back-button" onClick={() => navigate(-1)}>← Back</button>
      <h2 className="gat-heading">🧠 General Aptitude (GAT)</h2>
      <div className="gat-grid">
        {gatTopics.map((topic) => (
          <Link to={topic.path} key={topic.name} className="gat-card">
            <span className="gat-icon">{topic.icon}</span>
            <h3>{topic.name}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default GAT;
