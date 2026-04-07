export default function Drinks() {
  const drinksData = [
    { img: '/images/IMG_6703.jpg', name: 'Secret Garden', desc: 'Elderflower, cucumber, mint, and sparkling water — a garden in every sip.', tag: 'Mocktail' },
    { img: '/images/IMG_6704.jpg', name: 'Ruby Sunrise', desc: 'Hibiscus, pomegranate, ginger kombucha, and citrus zest. Pure radiance.', tag: 'Mocktail' },
    { img: '/images/IMG_6705.jpg', name: 'Cloud Nine', desc: 'Lychee, coconut cream, blue pea butterfly, rose water — cloud in a glass.', tag: 'Mocktail' },
    { img: '/images/IMG_6706.jpg', name: 'Golden Glow', desc: 'Fresh turmeric, orange juice, ginger, and sparkling water.', tag: 'Mocktail' },
    { img: '/images/IMG_6707.jpg', name: 'Summer Breeze', desc: 'Watermelon, mint, lime, and crushed ice.', tag: 'Mocktail' },
    { img: '/images/IMG_6708.jpg', name: 'Sunset Boulevard', desc: 'Peach puree, cranberry, and a splash of lime.', tag: 'Mocktail' },
  ];

  return (
    <section id="drinks" className="section drinks-section" aria-labelledby="drinks-heading">
      <div className="container">
        <div className="section-intro-split">
          <div className="intro-image" data-aos="fade-up">
            <img src="/images/Mocktails.png" alt="Signature mocktails at The Secret Place" loading="lazy" />
          </div>
          <div className="intro-text" data-aos="fade-up">
            <div className="section-header left" style={{ marginBottom: 0 }}>
              <span className="section-tag">Refreshing Escapes</span>
              <h2 id="drinks-heading" className="section-title left">Signature Mocktails</h2>
              <p className="section-desc" style={{ marginLeft: 0 }}>Alcohol-free masterpieces crafted with fresh exotic ingredients.</p>
            </div>
            <p className="intro-desc">Vibrant, refreshing, and entirely alcohol-free. Our signature mocktails combine fresh exotic fruits, delicate herbs, and sparkling elements for a beautifully layered and unforgettable experience.</p>
          </div>
        </div>
        <div className="drinks-grid">
          {drinksData.map((drink, index) => (
            <div className="drink-card photo-card" data-aos="fade-up" key={index}>
              <div className="card-img-wrap">
                <img src={drink.img} alt={drink.name} loading="lazy" />
              </div>
              <h3>{drink.name}</h3>
              <p>{drink.desc}</p>
              <span className="drink-tag">{drink.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
