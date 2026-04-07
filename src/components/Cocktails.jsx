export default function Cocktails() {
  const cocktailData = [
    { img: '/images/IMG_6695.jpg', name: 'Gold Rush Martini', desc: 'Honey bourbon, fresh lemon, and a touch of gold shimmer.', tag: 'Signature' },
    { img: '/images/IMG_6697.jpg', name: 'Midnight Noir', desc: 'Single malt whiskey, black cherry reduction, smoked rosemary.', tag: 'Smoked' },
    { img: '/images/IMG_6698.jpg', name: 'The Kingmaker', desc: 'Premium aged rum, passionfruit, Thai basil, and mezcal float.', tag: 'Exotic' },
    { img: '/images/IMG_6699.jpg', name: 'Crimson Velvet', desc: 'Vodka, fresh raspberry puree, vanilla, and chocolate bitters.', tag: 'Sweet' },
    { img: '/images/IMG_6700.jpg', name: 'Golden Era', desc: 'Gin, elderflower liqueur, cucumber ribbon, tonic, and gold leaf.', tag: 'Classic' },
    { img: '/images/IMG_6701.jpg', name: 'Smoke & Mirrors', desc: 'Tequila anejo, agave, grapefruit oil, and chili-lime rim.', tag: 'Spicy' },
  ];

  return (
    <section id="cocktails" className="section drinks-section" aria-labelledby="cocktails-heading">
      <div className="container">
        <div className="section-intro-split">
          <div className="intro-image" data-aos="fade-up">
            <img src="/images/cocktail.png" alt="Premium Cocktails" loading="lazy" />
          </div>
          <div className="intro-text" data-aos="fade-up">
            <div className="section-header left" style={{ marginBottom: 0 }}>
              <span className="section-tag">Liquid Art</span>
              <h2 id="cocktails-heading" className="section-title left">Premium Cocktails</h2>
              <p className="section-desc" style={{ marginLeft: 0 }}>Hand-crafted creations pushing the boundaries of mixology.</p>
            </div>
            <p className="intro-desc">Experience our exclusive lineup of premium cocktails. Each drink is a masterpiece of flavor and presentation, crafted by our expert mixologists with the finest spirits to elevate your evening.</p>
          </div>
        </div>
        <div className="drinks-grid">
          {cocktailData.map((drink, index) => (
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
