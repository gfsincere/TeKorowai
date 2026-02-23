import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <a href="/" className="logo-text">Te Korowai</a>
          <nav>
            <ul className="nav">
              <li><a href="#about">About</a></li>
              <li><a href="#what-we-do">What We Do</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <h1>Māori Wardens</h1>
            <p className="tagline">
              Serving our communities with manaaki, respect, and care. Te Korowai — the cloak that protects and connects.
            </p>
            {/* Use your own hero image: place it in public/images/ and set src to /images/your-hero.jpg */}
            <div className="hero-image-wrap">
              <img
                src="/images/hero.jpg"
                alt="Māori Wardens in the community"
                className="hero-image"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.nextElementSibling?.classList.remove('hero-placeholder-hidden')
                }}
              />
              <div className="hero-placeholder hero-placeholder-hidden" aria-hidden="true">
                <p style={{ padding: '3rem', margin: 0, color: 'rgba(255,255,255,0.6)' }}>
                  Add <code>hero.jpg</code> to <code>public/images/</code> for your hero image.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <h2>About Us</h2>
          <p>
            The Māori Wardens are a long-standing voluntary service that supports whānau and communities across Aotearoa. 
            Under Te Korowai, we work with mana and tikanga to keep people safe and connected.
          </p>
          <p>
            Our wardens are trained, dedicated volunteers who work alongside police, events, and community groups 
            to provide a visible, caring presence and practical support.
          </p>
        </section>

        <section id="what-we-do" className="section">
          <h2>What We Do</h2>
          <p>
            We support community events, patrols, and outreach. We assist at sports events, cultural gatherings, 
            and in town centres — always with a focus on de-escalation, safety, and whanaungatanga.
          </p>
          <p>
            If you need wardens for an event or want to learn more about our work, get in touch.
          </p>
        </section>

        <section className="cta">
          <h2>Get in Touch</h2>
          <p>Contact us to request wardens, partner with us, or find out how you can support our mahi.</p>
          <div className="cta-buttons">
            <a href="#contact">
              <button type="button" className="primary">Contact Us</button>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="footer-inner">
          <ul className="footer-nav">
            <li><a href="#about">About</a></li>
            <li><a href="#what-we-do">What We Do</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <p>© Te Korowai — Māori Wardens. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
