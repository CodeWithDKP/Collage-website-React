import logo from "../assets/logo.jpeg";
import { Link } from "react-router-dom";

function Header() {

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Courses", path: "/courses" },
    { name: "Profiles", path: "/profiles" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Contact", path: "/contact" }
  ];


  return (
    <header className="header">
      <div className="logo-section">
        <img src={logo} alt="Shatya University" className="logo" />
        <h1>Shatya University</h1>
      </div>
      <nav>
        {links.map((link, i) => (
          <Link key={i} to={link.path} style={{ margin: "0 10px" }}>
            {link.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export default Header;
