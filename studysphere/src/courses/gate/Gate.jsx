import { Link } from 'react-router-dom';

const Gate = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>GATE Departments</h2>
      <ul>
        <li><Link to="/courses/gate/Cse">💻 CSE</Link></li>
        <li><Link to="/courses/gate/Ece">📡 ECE</Link></li>
        <li><Link to="/courses/gate/Mec">⚙️ MECH</Link></li>
        <li><Link to="/courses/gate/Civil">🏗️ CIVIL</Link></li>
        <li><Link to="/courses/gate/Eee">🔌 EEE</Link></li>
        <li><Link to="/courses/gate/Aiml">🤖 AIML</Link></li>
      </ul>
    </div>
  );
};

export default Gate;
