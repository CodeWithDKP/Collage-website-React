function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* University Info */}
        <div className="footer-section">
          <h3>Shatya University</h3>
          <p>
            Premier institution offering programs in Science, Arts, and Commerce. 
            Dedicated to academic excellence, research, and holistic student development.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#courses">Courses</a></li>
            <li><a href="#students">Student Profiles</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>Email: info@shatyauniversity.edu</p>
          <p>Phone: +91 123-456-7890</p>
          <p>Address: 123 Main St, City, Country</p>
        </div>

        {/* Social Media */}
        <div className="footer-section">
          <h4>Follow Us</h4>
          <p>
            <a href="#">Facebook</a> | 
            <a href="#"> Twitter</a> | 
            <a href="#"> Instagram</a> | 
            <a href="#"> LinkedIn</a>
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Shatya University. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
