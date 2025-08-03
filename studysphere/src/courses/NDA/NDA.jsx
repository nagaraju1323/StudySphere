import { Link } from 'react-router-dom';

const NDA = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>National Defence Academy (NDA)</h2>
      <ul>
        <li><Link to="/courses/NDA/Maths">➗ Mathematics</Link></li>
        <li><Link to="/courses/NDA/GAT">🧠 General Ability</Link></li>
      </ul>
    </div>
  );
};

export default NDA;
