
import { Link } from 'react-router-dom';

const Eee = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Electrical Engineering (EEE)</h2>
      <ul>
        <li><Link to="/courses/gate/eee/power-systems">⚡ Power Systems</Link></li>
        <li><Link to="/courses/gate/eee/electrical-machines">🌀 Electrical Machines</Link></li>
        <li><Link to="/courses/gate/eee/control-systems">🎛️ Control Systems</Link></li>
        <li><Link to="/courses/gate/eee/analog-electronics">📻 Analog Electronics</Link></li>
        <li><Link to="/courses/gate/eee/digital-electronics">💾 Digital Electronics</Link></li>
      </ul>
    </div>
  );
};

export default Eee;
