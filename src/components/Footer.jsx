export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-logo">
          <img src="/images/logo.jpeg" alt="The Secret Place Restobar Logo" className="footer-logo-img" />
        </div>
        <p className="footer-tagline">Where Nights Turn Into Experiences</p>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#drinks">Drinks</a>
          <a href="#food">Food</a>
          <a href="#about">Our Story</a>
          <a href="#events">Events</a>
          <a href="#gallery">Gallery</a>
          <a href="#reservation">Reserve</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {currentYear} The Secret Place Resto Bar. All rights reserved. | Bengaluru, Karnataka</p>
      </div>
    </footer>
  );
}
