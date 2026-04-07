export default function About() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-grid">
          <div className="about-visual" data-aos="fade-up">
            <div className="about-emblem">
              <div className="emblem-ring outer"></div>
              <div className="emblem-ring middle"></div>
              <div className="emblem-center">
                <span className="emblem-star">✦</span>
                <span className="emblem-year">Est. 2022</span>
              </div>
            </div>
            <div className="about-stat-grid">
              <div className="about-stat">
                <span className="stat-num">50<sup>+</sup></span>
                <span className="stat-label">Signature Drinks</span>
              </div>
              <div className="about-stat">
                <span className="stat-num">100<sup>+</sup></span>
                <span className="stat-label">Menu Items</span>
              </div>
              <div className="about-stat">
                <span className="stat-num">5⭐</span>
                <span className="stat-label">Avg. Rating</span>
              </div>
              <div className="about-stat">
                <span className="stat-num">10K<sup>+</sup></span>
                <span className="stat-label">Happy Guests</span>
              </div>
            </div>
          </div>
          <div className="about-content" data-aos="fade-up">
            <span className="section-tag">Our Story</span>
            <h2 id="about-heading" className="section-title left">
              A Hidden Gem<br/>Behind The City Lights
            </h2>
            <div className="about-divider"></div>
            <p className="about-para">
              Tucked away in the heart of Bengaluru, <strong>The Secret Place Resto Bar</strong> was born from a vision — to create a sanctuary where luxury meets nightlife, where every corner whispers an untold story.
            </p>
            <p className="about-para">
              Not just a restaurant. Not merely a bar. It is a <em>destination</em> — known only to those who seek the extraordinary. From handcrafted cocktails that glow in the dark to gourmet platters that redefine fine dining, every detail here is curated with obsession.
            </p>
            <p className="about-para">
              Whether you arrive for a quiet evening with a loved one or a grand celebration with your tribe, The Secret Place wraps every moment in golden warmth, music, and memories that last a lifetime.
            </p>
            <blockquote className="about-quote">
              "Some places are found on maps. Ours is found in the heart."
            </blockquote>
            <a href="#reservation" className="btn btn-gold">Make a Reservation</a>
          </div>
        </div>
      </div>
    </section>
  );
}
