import { useEffect } from 'react';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Cocktails from './components/Cocktails';
import Drinks from './components/Drinks';
import Food from './components/Food';
import About from './components/About';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Reservation from './components/Reservation';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    // Scroll reveal observer for elements with data-aos
    const aosElements = document.querySelectorAll('[data-aos]');
    if ('IntersectionObserver' in window) {
      const aosObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const siblings = Array.from(entry.target.parentElement.querySelectorAll('[data-aos]'));
            const index = siblings.indexOf(entry.target);
            entry.target.style.transitionDelay = (index * 0.1) + 's';
            entry.target.classList.add('is-visible');
            aosObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      aosElements.forEach((el) => aosObserver.observe(el));
    } else {
      aosElements.forEach((el) => el.classList.add('is-visible'));
    }

    // Scroll gold glow observer for cards
    const cards = document.querySelectorAll('.drink-card, .food-card, .event-card');
    if ('IntersectionObserver' in window) {
      const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.borderColor = 'rgba(212,175,55,0.25)';
          }
        });
      }, { threshold: 0.1 });
      cards.forEach((c) => cardObserver.observe(c));
    }
  }, []);

  return (
    <>
      <Cursor />
      <Navbar />
      <Hero />
      <Cocktails />
      <Drinks />
      <Food />
      <About />
      <Events />
      <Gallery />
      <Reservation />
      <Contact />
      <Footer />
    </>
  );
}
