import './Home.css';
import CourseCard from '../components/CourseCard';

const courses = [
  {
    name: 'NDA',
    icon: '🪖',
    fullForm: 'National Defense Academy',
    link: '/courses/NDA/',
    image: 'https://via.placeholder.com/150?text=NDA',
    className: 'nda',
  },
  {
    name: 'GATE',
    icon: '🧠',
    fullForm: 'Graduate Aptitude Test in Engineering',
    link: '/courses/gate/',
    image: 'https://via.placeholder.com/150?text=GATE',
    className: 'gate',
  },
  {
    name: 'NEET',
    icon: '🧬',
    fullForm: 'National Eligibility cum Entrance Test',
    link: '/courses/NEET/',
    image: 'https://via.placeholder.com/150?text=NEET',
    className: 'neet',
  },
  {
    name: 'JEE MAIN',
    icon: '🧪',
    fullForm: 'Joint Entrance Examination MAIN',
    link: '/courses/Jee_main/',
    image: 'https://via.placeholder.com/150?text=JEE+MAIN',
    className: 'jee',
  },
];

const Home = () => {
  return (
    <div className="home-wrapper">
      <div className="courses-card">
        <h3 className="section-title">📚 Courses</h3>
        <div className="course-grid">
          {courses.map((course) => (
            <CourseCard key={course.name} {...course} />
          ))}
        </div>
      </div>

      <div className="info-card">
        <h3 className="section-title">🧠 About StudySphere</h3>
        <p className="info-text">
          StudySphere is an all-in-one learning platform designed to empower students with streamlined access to a responsive interface.
          With a focus on accessibility, engagement, and smart integration, StudySphere aims to make self-paced learning more effective and enjoyable
          for students across various academic levels.
        </p>
      </div>
    </div>
  );
};

export default Home;
