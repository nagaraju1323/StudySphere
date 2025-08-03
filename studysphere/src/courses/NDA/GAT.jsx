import { Link } from 'react-router-dom';

const GAT = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>General Aptitude (GAT)</h2>
      <ul>
        <li><Link to="/courses/gate/gat/verbal">🗣️ Verbal Ability</Link></li>
        <li><Link to="/courses/gate/gat/quantitative">➕ Quantitative Aptitude</Link></li>
        <li><Link to="/courses/gate/gat/logical-reasoning">🧩 Logical Reasoning</Link></li>
        <li><Link to="/courses/gate/gat/data-interpretation">📊 Data Interpretation</Link></li>
        <li><Link to="/courses/gate/gat/numerical-analysis">🔢 Numerical Analysis</Link></li>
      </ul>
    </div>
  );
};

export default GAT;
