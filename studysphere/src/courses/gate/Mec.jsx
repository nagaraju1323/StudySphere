import { Link } from 'react-router-dom';

const Mec = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Mechanical Engineering</h2>
      <ul>
        <li><Link to="/courses/gate/mec/thermodynamics">🔥 Thermodynamics</Link></li>
        <li><Link to="/courses/gate/mec/machines">⚙️ Theory of Machines</Link></li>
        <li><Link to="/courses/gate/mec/design">📐 Machine Design</Link></li>
        <li><Link to="/courses/gate/mec/fluid">💨 Fluid Mechanics</Link></li>
        <li><Link to="/courses/gate/mec/production">🏭 Production Engineering</Link></li>
      </ul>
    </div>
  );
};

export default Mec;
