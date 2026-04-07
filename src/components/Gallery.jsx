export default function Gallery() {
  const images = [
    { src: '/images/IMG_6716.jpg', alt: 'The Secret Place moment', tag: 'Ambience', classes: 'tall' },
    { src: '/images/IMG_6718.jpg', alt: 'The Secret Place night vibe', tag: 'Nightlife', classes: '' },
    { src: '/images/IMG_6719.jpg', alt: 'Cocktail showcase', tag: 'Details', classes: '' },
    { src: '/images/IMG_6720.jpg', alt: 'Aesthetics', tag: 'Bar', classes: 'wide' },
    { src: '/images/IMG_6721.jpg', alt: 'Dining experience', tag: 'Experience', classes: '' },
    { src: '/images/IMG_6722.jpg', alt: 'Bar details', tag: 'Menu', classes: '' },
    { src: '/images/IMG_6725.jpg', alt: 'Beautiful setup', tag: 'Ambience', classes: 'tall' },
    { src: '/images/IMG_6729.jpg', alt: 'Restaurant evening', tag: 'Vibe', classes: '' },
    { src: '/images/IMG_6730.jpg', alt: 'Premium pouring', tag: 'Cocktails', classes: 'wide' },
    { src: '/images/IMG_9720.jpg', alt: 'Party time', tag: 'Nightlife', classes: '' },
    { src: '/images/IMG_9722.jpg', alt: 'Friends having fun', tag: 'People', classes: '' },
    { src: '/images/IMG_6654.jpg', alt: 'Luxury seating', tag: 'Interior', classes: '' },
  ];

  return (
    <section id="gallery" className="section gallery-section" aria-labelledby="gallery-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Moments & Memories</span>
          <h2 id="gallery-heading" className="section-title">Gallery</h2>
          <p className="section-desc">A glimpse into the world of The Secret Place.</p>
        </div>
        <div className="gallery-grid">
          {images.map((img, idx) => (
            <div className={`gallery-item ${img.classes}`} data-aos="fade-up" key={idx}>
              <img src={img.src} alt={img.alt} loading="lazy" />
              <div className="gallery-overlay"><span>{img.tag}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
