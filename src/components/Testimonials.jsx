function Testimonials() {
const testimonials = [
  {
    name: "Akhira Nandan",
    text: "Our B.Sc program offers hands-on lab experience and strong theoretical knowledge to prepare you for research, industry, or higher education.",
    role: "Bachelor of Science"
  },
  {
    name: "Jay Simha Naidu",
    text: "The B.A program encourages critical thinking, creativity, and communication skills with a focus on humanities and social sciences.",
    role: "Bachelor of Arts"
  },
  {
    name: "Krush",
    text: "Our B.Com program equips students with a solid foundation in finance, accounting, and business strategy for corporate careers.",
    role: "Bachelor of Commerce"
  },
  {
    name: "Hemanth Chowdary",
    text: "The MBA program combines leadership training, strategic thinking, and practical business solutions to shape future industry leaders.",
    role: "Master of Business Administration"
  },
  {
    name: "Kumar",
    text: "Our BCA program provides students with essential programming, software development, and IT management skills for the digital age.",
    role: "Bachelor of Computer Applications"
  },
  {
    name: "Sneha Latha",
    text: "This M.Sc program offers in-depth expertise in data analysis, machine learning, and visualization to prepare you for high-demand tech careers.",
    role: "Master of Science in Data Analytics"
  }
];


  return (
    <section className="testimonials">
      <h2>What Our Students Say</h2>
      <div className="testimonial-list">
        {testimonials.map((t, index) => (
          <div className="testimonial" key={index}>
            <p className="testimonial-text">"{t.text}"</p>
            <h4>{t.name}</h4>
            <span>{t.role}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
