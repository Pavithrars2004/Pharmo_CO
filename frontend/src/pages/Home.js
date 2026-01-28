import "./Home.css";

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>
          Revolutionizing <span>Healthcare</span> with AI
        </h1>
        <p>
          PharmoCo leverages artificial intelligence to accelerate drug
          discovery, optimize research, and improve patient outcomes.
        </p>

        <div className="hero-buttons">
          <button className="primary">Get Started</button>
          <button className="secondary">Learn More</button>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>AI Drug Discovery</h3>
          <p>Faster, smarter identification of promising compounds.</p>
        </div>

        <div className="feature-card">
          <h3>Clinical Intelligence</h3>
          <p>Data-driven insights for safer and effective trials.</p>
        </div>

        <div className="feature-card">
          <h3>Secure & Scalable</h3>
          <p>Enterprise-grade security with cloud scalability.</p>
        </div>
      </section>
    </div>
  );
}
