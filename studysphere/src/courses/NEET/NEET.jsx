import { Link } from 'react-router-dom';

const NEET = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>NEET Subjects</h2>
      <ul>
        <li><Link to="/courses/neet/biology">🧪 Biology</Link></li>
        <li><Link to="/courses/NEET/phy">🔭 Physics</Link></li>
        <li><Link to="/courses/NEET/chem">⚗️ Chemistry</Link></li>
      </ul>
    </div>
  );
};

export default NEET;
