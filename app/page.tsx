export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="RBApp home">
          RB<span>+</span>
        </a>
        <div className="nav-links">
          <a href="#foundation">Foundation</a>
          <a href="#next">What’s next</a>
        </div>
        <a className="nav-cta" href="#foundation">
          Explore the setup
        </a>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow">
            <span /> Your new digital home
          </p>
          <h1>
            Start simple.
            <br />
            Build something <em>remarkable.</em>
          </h1>
          <p className="intro">
            RBApp is a clean, fast foundation for your next idea—designed to
            look sharp today and grow with whatever comes tomorrow.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#foundation">
              See what’s inside <span aria-hidden="true">↘</span>
            </a>
            <a className="text-link" href="#next">
              Make it yours <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="hero-card" aria-label="Website launch status">
          <div className="card-topline">
            <span>RB / 001</span>
            <span className="live"><i /> LIVE</span>
          </div>
          <div className="orbit" aria-hidden="true">
            <div className="orbit-ring orbit-one" />
            <div className="orbit-ring orbit-two" />
            <div className="orbit-core">RB</div>
          </div>
          <div className="card-bottomline">
            <span>Foundation</span>
            <strong>READY</strong>
          </div>
        </div>
      </section>

      <section className="marquee" aria-label="Site qualities">
        <div>
          <span>FAST BY DEFAULT</span><i>✦</i>
          <span>RESPONSIVE EVERYWHERE</span><i>✦</i>
          <span>READY TO EVOLVE</span><i>✦</i>
          <span>FAST BY DEFAULT</span><i>✦</i>
        </div>
      </section>

      <section className="foundation shell" id="foundation">
        <div className="section-heading">
          <p className="section-number">01 / FOUNDATION</p>
          <h2>Everything you need.<br />Nothing you don’t.</h2>
        </div>
        <div className="feature-grid">
          <article>
            <span className="feature-index">01</span>
            <h3>Fast from the first click</h3>
            <p>A modern foundation built for quick loads, smooth browsing, and a crisp first impression.</p>
          </article>
          <article>
            <span className="feature-index">02</span>
            <h3>Made for every screen</h3>
            <p>A flexible layout that feels considered on phones, tablets, laptops, and everything between.</p>
          </article>
          <article>
            <span className="feature-index">03</span>
            <h3>Easy to take further</h3>
            <p>A simple structure that is ready for your real story, projects, products, or next big launch.</p>
          </article>
        </div>
      </section>

      <section className="next-section" id="next">
        <div className="shell next-inner">
          <p className="section-number light">02 / WHAT’S NEXT</p>
          <h2>Your foundation is ready.<br /><span>Now make it unmistakably yours.</span></h2>
          <p>Bring the story, the work, and the ambition. The rest is ready to move with you.</p>
          <a className="button button-light" href="#top">Back to the top <span aria-hidden="true">↑</span></a>
        </div>
      </section>

      <footer className="footer shell">
        <a className="brand" href="#top" aria-label="RBApp home">RB<span>+</span></a>
        <p>Built for what’s next.</p>
        <p>© {new Date().getFullYear()} RBApp</p>
      </footer>
    </main>
  );
}
