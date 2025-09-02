import logo from "../assets/logo.jpeg";

function Header() {
  const links = ["About", "Courses", "Students", "Testimonials", "Contact"];

  const handleClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="header">
      <div className="logo-section">
        <img src={logo} alt="Shatya University" className="logo" />
        <h1>Shatya University</h1>
      </div>
      <nav>
        {links.map((name, i) => (
          <a key={i} href={`#${name.toLowerCase()}`} onClick={(e) => handleClick(e, name)}>
            {name}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Header;
