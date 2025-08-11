import './Home.css';
import CourseCard from '../components/CourseCard';

const courses = [
  {
    name: 'NDA',
    // icon: '🪖',
    fullForm: 'National Defense Academy',
    link: '/courses/NDA/',
    image: '/images/nda.png',
    className: 'nda',
  },
  {
    name: 'GATE',
    // icon: '🧠',
    fullForm: 'Graduate Aptitude Test in Engineering',
    link: '/courses/gate/',
    image: '/images/gate.png',
    className: 'gate',
  },
  {
    name: 'NEET',
    // icon: '🧬',
    fullForm: 'National Eligibility cum Entrance Test',
    link: '/courses/NEET/',
    image: '/images/neet.png',
    className: 'neet',
  },
  {
    name: 'JEE MAIN',
    // icon: '🧪',
    fullForm: 'Joint Entrance Examination MAIN',
    link: '/courses/Jee_main/',
    image: '/images/jee_main.png',
    className: 'jee',
  },
];

const Home = () => {
  return (
    <div className="home-wrapper">
      <div className="info-text">
        <p><b>About Study Sphere</b></p>
        StudySphere is an all-in-one learning platform designed to empower students with streamlined access to a responsive interface.
        With a focus on accessibility, engagement, and smart integration, StudySphere aims to make self-paced learning more effective and enjoyable
        for students across various academic levels.

        Of course. "The Study Sphere" is not a single, formally defined term but rather a concept that describes the holistic environment a person creates for effective learning and academic productivity.

Think of it as your personal learning ecosystem. It encompasses not just your desk, but every physical, digital, and mental element that influences how you study. The goal of optimizing your study sphere is to create a seamless, low-friction environment where focus comes naturally and learning is maximized.

Here is a breakdown of the key components of a study sphere:

Dedicated Space: Having a specific spot—whether it's a desk, a corner of a room, or a particular chair at the library—that is used only for studying. This creates a strong psychological association between the location and the act of focusing.

Organization: A clean, uncluttered desk with essential tools within reach (pens, paper, textbooks, computer). This reduces the mental energy wasted searching for items.

Ergonomics: A comfortable chair, a desk at the proper height, and good lighting to prevent physical strain and fatigue.
Mindset: Cultivating a growth mindset, where you believe your abilities can be developed through dedication and hard work, rather than a fixed mindset where you see them as static.

Goal Setting: Defining clear, specific, and achievable goals for each study session (e.g., "Complete 10 practice problems for Chapter 3" instead of just "Study Math").

Time Management Techniques: Using proven methods like the Pomodoro Technique (studying in focused 25-minute intervals 
      </div>

      <b><h3 className="section-title" id="courses">📖 Courses</h3></b> {/* Add ID here */}
      <div className="course-container">
        <div className="course-grid">
          {courses.map((course) => (
            <CourseCard key={course.name} {...course} />
          ))}
        </div>
        <p>               The four examinations—NDA, GATE, NEET, and JEE Main—are pillars of the
           Indian higher education and career landscape. Each serves as a gateway 
           to a distinct and highly sought-after professional path: defence services,
            postgraduate engineering and research, medicine, and undergraduate engineering,
             respectively. Here is a detailed breakdown of each.</p>
        

      </div>
    </div>
  );
};

export default Home;
