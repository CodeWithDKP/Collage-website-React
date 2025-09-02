import student1 from "../assets/student1.jpg";
import student2 from "../assets/student2.jpg";
import student3 from "../assets/student3.jpg";
import student4 from "../assets/student4.jpg";
import student5 from "../assets/student5.jpg";
import student6 from "../assets/student6.jpg";
import student7 from "../assets/student7.jpg";


function MyProfile({ students }) {
  const images = [student1, student2, student3, student4, student5,student6,student7];

  return (
    <section id="students" className="section myprofile-section">
      <h2>Student Profiles</h2>
      <div className="students-grid">
        {students.map((student, i) => (
          <div key={i} className="student-card">
            <img src={images[i]} alt={student.name} />
            <h3>{student.name}</h3>
            <p>
              <strong>Course:</strong> {student.course} <br />
              <strong>Year:</strong> {student.year} <br />
              <strong>Department:</strong> {student.department} <br />
              <strong>Email:</strong> {student.email} <br />
              <strong>Phone:</strong> {student.phone}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MyProfile;
