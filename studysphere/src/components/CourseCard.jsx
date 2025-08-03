import { Link } from 'react-router-dom';
 // Optional: separate styles if needed

const CourseCard = ({ name, icon, fullForm, link, image, className }) => {
  return (
    <Link to={link} className={`course-card ${className}`}>
      <img src={image} alt={name} className="course-image" />
      <div className="course-info">
        <h4 className="course-title">{icon} {name}</h4>
        <p className="course-fullform">{fullForm}</p>
      </div>
    </Link>
  );
};

export default CourseCard;
