import { Link } from 'react-router-dom';

const JEE_MAIN = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>JEEMAIN Departments</h2>
      <ul>
        <li><Link to="/courses/Jee_main/Physics">📘 Physics</Link></li>
        <li><Link to="/courses/Jee_main/Chemistry">📗 Chemistry</Link></li>
        <li><Link to="/courses/Jee_main/Mathematics">📙 Mathematics</Link></li>

      </ul>
    </div>
  );
};

export default JEE_MAIN;
