import { useEffect } from 'react';

export default function Cursor() {
  useEffect(() => {
    const cursorGlow = document.getElementById('cursor-glow');
    const cursorDot  = document.getElementById('cursor-dot');
    let mouseX = 0, mouseY = 0;
    let glowX  = 0, glowY  = 0;
    let dotX   = 0, dotY   = 0;
    let raf;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    
    document.addEventListener('mousemove', onMouseMove);

    function animateCursor() {
      glowX += (mouseX - glowX) * 0.12;
      glowY += (mouseY - glowY) * 0.12;
      dotX  += (mouseX - dotX) * 0.45;
      dotY  += (mouseY - dotY) * 0.45;

      if (cursorGlow) {
        cursorGlow.style.transform = `translate3d(calc(${glowX}px - 50%), calc(${glowY}px - 50%), 0)`;
      }
      if (cursorDot) {
        cursorDot.style.transform = `translate3d(calc(${dotX}px - 50%), calc(${dotY}px - 50%), 0)`;
      }
      raf = requestAnimationFrame(animateCursor);
    }
    
    raf = requestAnimationFrame(animateCursor);

    const hoverTargets = 'a, button, input, select, textarea, .drink-card, .food-card, .event-card, .gallery-item';
    
    const onMouseOver = (e) => {
      if (e.target.closest(hoverTargets)) {
        document.body.classList.add('cursor-hover');
      }
    };
    const onMouseOut = (e) => {
      if (e.target.closest(hoverTargets)) {
        document.body.classList.remove('cursor-hover');
      }
    };

    const onMouseLeave = () => {
      if (cursorGlow) cursorGlow.style.opacity = '0';
      if (cursorDot)  cursorDot.style.opacity  = '0';
    };
    const onMouseEnter = () => {
      if (cursorGlow) cursorGlow.style.opacity = '';
      if (cursorDot)  cursorDot.style.opacity  = '';
    };

    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div id="cursor-glow"></div>
      <div id="cursor-dot"></div>
    </>
  );
}
