import campus from "../assets/campus.jpg";

function Hero() {
  return (
    <section className="hero">
      <img src={campus} alt="Campus" className="hero-img" />
      <div className="hero-text">
        <h2>Welcome to Shatya University</h2>
        <p>Empowering students with world-class education and opportunities.</p>
      </div>
    </section>
  );
}

export default Hero;
