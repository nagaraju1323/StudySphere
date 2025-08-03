import { Link } from 'react-router-dom';

const Ece = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Electronics & Communication (ECE)</h2>
      <ul>
        <li><Link to="/courses/gate/ece/signals">📶 Signals & Systems</Link></li>
        <li><Link to="/courses/gate/ece/communication">📡 Communication Systems</Link></li>
        <li><Link to="/courses/gate/ece/electromagnetics">🧲 Electromagnetics</Link></li>
        <li><Link to="/courses/gate/ece/analog">📻 Analog Circuits</Link></li>
        <li><Link to="/courses/gate/ece/digital">💾 Digital Circuits</Link></li>
      </ul>
    </div>
  );
};

export default Ece;
