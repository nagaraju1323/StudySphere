import { Link } from 'react-router-dom';

const Chemistry = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Chemistry</h2>
      <ul>
        <li><Link to="/courses/neet/chemistry/organic">🧪 Organic Chemistry</Link></li>
        <li><Link to="/courses/neet/chemistry/inorganic">🧱 Inorganic Chemistry</Link></li>
        <li><Link to="/courses/neet/chemistry/physical">⚛️ Physical Chemistry</Link></li>
        <li><Link to="/courses/neet/chemistry/atomic-structure">🔬 Atomic Structure</Link></li>
        <li><Link to="/courses/neet/chemistry/chemical-bonding">🔗 Chemical Bonding</Link></li>
      </ul>
    </div>
  );
};

export default Chemistry;
