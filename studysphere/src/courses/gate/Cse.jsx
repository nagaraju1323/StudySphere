import { Link } from 'react-router-dom';
import './Cse.css';

const subjects = [
  { name: 'Data Structures', icon: '🌳', path: '/courses/gate/Cse/DataStructures' },
  { name: 'Algorithms', icon: '📐', path: '/courses/gate/Cse/Algorithms' },
  { name: 'Operating Systems', icon: '🖥️', path: '/courses/gate/Cse/OS' },
  { name: 'Computer Networks', icon: '🌐', path: '/courses/gate/Cse/Networks' },
  { name: 'Databases', icon: '🗄️', path: '/courses/gate/Cse/DBMS' },
  { name: 'Theory of Computation', icon: '🧮', path: '/courses/gate/Cse/TOC' },
];

const Cse = () => {
  return (
    <div className="cse-container">
      <div className="cse-nav">
        <Link to="/courses/gate" className="home-button">🏬 Departments</Link>
      </div>

      <div className="cse-header">
        <h1>💻 CSE Subjects</h1>
        <p>Welcome to the Computer Science Engineering section. Choose a subject to begin learning.</p>
      </div>

      <div className="cse-grid">
        {subjects.map((subject) => (
          <Link to={subject.path} key={subject.name} className="cse-card">
            <span className="cse-icon">{subject.icon}</span>
            <h3>{subject.name}</h3>
            <p>Start learning</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Cse;
