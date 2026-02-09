import './App.css';

function App() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="nav">
        <div className="container">
          <h2>MyStartup</h2>
        </div>
      </nav>

      {/* HERO (UPDATED – no container here) */}
      <section className="hero">
        <div className="hero-content">
          <h1>Grow your business</h1>
          <p>
            We help startups build better products with modern technology.
          </p>
          <button>Get Started</button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="container feature-grid">
          <div className="card">
            <h3>Fast</h3>
            <p>Optimized performance for speed.</p>
          </div>

          <div className="card">
            <h3>Secure</h3>
            <p>Top-level security standards.</p>
          </div>

          <div className="card">
            <h3>Scalable</h3>
            <p>Grows easily with your business.</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact">
        <div className="container">
          <h2>Contact Us</h2>
          <div className="contact-box">
            <input type="email" placeholder="Your email" />
            <button>Submit</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="container">
          © 2026 MyStartup. All rights reserved.
        </div>
      </footer>
    </>
  );
}

export default App;
