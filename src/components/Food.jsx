export default function Food() {
  const foodData = [
    { img: '/images/IMG_6709.jpg', name: 'Secret Sizzler Platter', desc: 'Marinated tenderloin, crispy potatoes, grilled vegetables on a sizzling cast iron plate.', price: '₹ 649', badge: "Chef's Pick", isChef: true },
    { img: '/images/IMG_6710.jpg', name: 'Gold Grilled Chicken', desc: 'Free-range chicken glazed with truffle butter, served with saffron risotto and microgreens.', price: '₹ 549', badge: 'Bestseller', isChef: false },
    { img: '/images/IMG_6711.jpg', name: 'Royal Prawn Platter', desc: 'Tiger prawns in garlic butter sauce, lemon zest, and chilli oil served with artisan bread.', price: '₹ 749', badge: "Chef's Pick", isChef: true },
    { img: '/images/IMG_6712.jpg', name: 'Secret Wagyu Burger', desc: 'Wagyu beef patty, aged cheddar, caramelized onions, truffle aioli in a brioche bun.', price: '₹ 499', badge: 'Popular', isChef: false },
    { img: '/images/IMG_6713.jpg', name: 'Black Truffle Pizza', desc: 'Charcoal base, truffle cream, wild mushrooms, grana padano, and fresh thyme.', price: '₹ 599', badge: 'Exclusive', isChef: false },
    { img: '/images/IMG_6715.jpg', name: 'Midnight Caesar', desc: 'Charred romaine, crispy pancetta, 62° egg, black pepper parmesan, house dressing.', price: '₹ 349', badge: 'Healthy', isChef: false },
  ];

  return (
    <section id="food" className="section food-section" aria-labelledby="food-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Culinary Excellence</span>
          <h2 id="food-heading" className="section-title">Top Foods</h2>
          <p className="section-desc">Premium plates crafted to perfection — every dish a masterpiece.</p>
        </div>
        <div className="food-grid">
          {foodData.map((food, index) => (
            <div className="food-card photo-card" data-aos="fade-up" key={index}>
              <div className="card-img-wrap">
                <img src={food.img} alt={food.name} loading="lazy" />
              </div>
              <div className="food-card-inner">
                <div className="food-info">
                  <p>{food.desc}</p>
                  <div className="food-meta">
                    <span className={`food-badge ${food.isChef ? 'chef' : ''}`}>{food.badge}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
