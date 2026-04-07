import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);

      // Simple scroll spy logic
      const sections = document.querySelectorAll('section[id]');
      let current = '';
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute('id');
        }
      });
      if (current) setActiveHash('#' + current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  const smoothScroll = (e, hash) => {
    if (hash === '#reservation') return; // Reserve uses default anchor logic, maybe handled later
    
    e.preventDefault();
    setMenuOpen(false);
    
    if (hash === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetEl = document.querySelector(hash);
    if (targetEl) {
      const navH = 80;
      const top = targetEl.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Home', hash: '#home' },
    { name: 'Drinks', hash: '#drinks' },
    { name: 'Food', hash: '#food' },
    { name: 'Our Story', hash: '#about' },
    { name: 'Events', hash: '#events' },
    { name: 'Gallery', hash: '#gallery' },
  ];

  return (
    <nav id="navbar" role="navigation" className={scrolled ? 'scrolled' : ''}>
      <div className="nav-inner">
        <a href="#home" className="nav-logo" aria-label="The Secret Place Resto Bar" onClick={(e) => smoothScroll(e, '#home')}>
          <img src="/images/logo.jpeg" alt="The Secret Place Restobar Logo" className="nav-logo-img" />
        </a>
        <button 
          className={`hamburger ${menuOpen ? 'open' : ''}`} 
          id="hamburger" 
          aria-label="Toggle Menu" 
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span><span></span><span></span>
        </button>
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`} id="nav-links">
          {navLinks.map((link) => (
            <li key={link.hash}>
              <a 
                href={link.hash} 
                className={`nav-link ${activeHash === link.hash ? 'active' : ''}`}
                onClick={(e) => smoothScroll(e, link.hash)}
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <a href="#reservation" className="nav-link nav-cta" onClick={(e) => smoothScroll(e, '#reservation')}>
              Reserve Table
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
