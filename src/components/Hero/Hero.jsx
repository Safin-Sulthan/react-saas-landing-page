import './Hero.css';
import hero from '../../assets/hero.png';
import dashboard from '../../assets/dashboard.png';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Build Your SaaS <span>10x Faster</span>
        </h1>

        <p>
          Launch your startup with a modern landing page designed for speed,
          scalability, and growth.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Start Free Trial</button>

          <button className="secondary-btn">Live Demo</button>
        </div>
      </div>

      <div className="hero-images">
        <img src={hero} className="hero-bg" />

        <img src={dashboard} className="hero-dashboard" />
      </div>
    </section>
  );
}

export default Hero;
