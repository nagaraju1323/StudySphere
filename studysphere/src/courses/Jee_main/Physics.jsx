import { Link } from 'react-router-dom';

const Physics = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Physics</h2>
      <ul>
        <li><Link to="/courses/neet/physics/mechanics">⚙️ Mechanics</Link></li>
        <li><Link to="/courses/neet/physics/thermodynamics">🔥 Thermodynamics</Link></li>
        <li><Link to="/courses/neet/physics/electrostatics">⚡ Electrostatics</Link></li>
        <li><Link to="/courses/neet/physics/optics">🔍 Optics</Link></li>
        <li><Link to="/courses/neet/physics/modern-physics">🧪 Modern Physics</Link></li>
      </ul>
    </div>
  );
};

export default Physics;
