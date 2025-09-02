import science from "../assets/science.jpg";
import arts from "../assets/arts.jpg";
import commerce from "../assets/commerce.jpg";
import BDA from "../assets/BDA.jpg";

function Courses() {
  const courses = [
    { name: "Bachelor of Science", image: science },
    { name: "Bachelor of Arts", image: arts },
    { name: "Bachelor of Commerce", image: commerce },
    { name: "Master of Business Administration", image: BDA },
  ];

  return (
    <section id="courses" className="section courses-section">
      <h2>Our Courses</h2>
      <div className="courses-grid">
        {courses.map((course, i) => (
          <div key={i} className="course-card">
            <img src={course.image} alt={course.name} />
            <h3>{course.name}</h3>
            <p>Join our {course.name} program to advance your career.</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Courses;
