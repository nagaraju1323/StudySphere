import { Link } from 'react-router-dom';

const Civil = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Civil Engineering</h2>
      <ul>
        <li><Link to="/courses/gate/civil/structural">🏛️ Structural Engineering</Link></li>
        <li><Link to="/courses/gate/civil/geotech">⛏️ Geotechnical Engineering</Link></li>
        <li><Link to="/courses/gate/civil/environmental">🌿 Environmental Engineering</Link></li>
        <li><Link to="/courses/gate/civil/transportation">🚦 Transportation Engineering</Link></li>
        <li><Link to="/courses/gate/civil/hydraulics">💧 Hydraulics</Link></li>
      </ul>
    </div>
  );
};

export default Civil;
