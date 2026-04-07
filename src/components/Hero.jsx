import { useEffect } from 'react';

export default function Hero() {
  useEffect(() => {
    // Parallax logic
    const heroImg = document.querySelector('.hero-img');
    const handleScroll = () => {
      if (!heroImg || window.scrollY > window.innerHeight) return;
      heroImg.style.transform = `scale(1.07) translateY(${window.scrollY * 0.2}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Particles logic
    const particleContainer = document.getElementById('particles');
    let intervalId;

    function createParticle() {
      if (!particleContainer) return;
      const p = document.createElement('div');
      p.classList.add('particle');
      const x = Math.random() * 100;
      const delay = Math.random() * 6;
      const duration = 5 + Math.random() * 8;
      const size = 1 + Math.random() * 3;

      p.style.cssText = `
        left: ${x}%;
        bottom: ${10 + Math.random() * 30}%;
        width: ${size}px;
        height: ${size}px;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
      `;
      particleContainer.appendChild(p);
      setTimeout(() => p.remove(), (delay + duration * 3) * 1000);
    }

    for (let i = 0; i < 30; i++) createParticle();
    intervalId = setInterval(() => {
      for (let i = 0; i < 4; i++) createParticle();
    }, 3000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(intervalId);
    };
  }, []);

  return (
    <section id="home" className="hero-section" aria-label="Hero">
      <div className="hero-bg">
        <img src="/images/image.png" alt="The Secret Place Resto Bar – actual venue at night" className="hero-img" />
        <div className="hero-overlay"></div>
        <div className="hero-particles" id="particles"></div>
      </div>
      <div className="hero-content">
        <div className="hero-badge">
          <span>✦</span>&nbsp;Bengaluru's Best Kept Secret&nbsp;<span>✦</span>
        </div>
        <h1 className="hero-title">
          <span className="line-reveal">The Secret Place</span>
          <span className="line-reveal accent-gold">Restrobar</span>
        </h1>
        <p className="hero-sub">Where Nights Turn Into Experiences</p>
        <div className="hero-divider">
          <span></span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#D4AF37">
            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/>
          </svg>
          <span></span>
        </div>
        <div className="hero-buttons">
          <a href="#reservation" id="btn-reserve" className="btn btn-gold">Reserve Table</a>
          <a href="#drinks" id="btn-menu" className="btn btn-outline">Explore Menu</a>
        </div>
        <div className="hero-scroll-hint" aria-hidden="true">
          <span>Scroll to discover</span>
          <div className="scroll-line"></div>
        </div>
      </div>
    </section>
  );
}
