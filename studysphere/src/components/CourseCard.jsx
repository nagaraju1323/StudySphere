import './CourseCard.css';

const CourseCard = ({ name, icon, fullForm, image, link, className }) => {
  return (
    <a href={link} className={`course-card ${className}`}>
      <div className="card-content">
        <img src={image} alt={`${name} logo`} className="course-image" />
        <h4 className="course-title">{icon} {name}</h4>
        <p className="course-subtitle">{fullForm}</p>
      </div>
    </a>
  );
};

export default CourseCard;
