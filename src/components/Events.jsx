export default function Events() {
  const eventsData = [
    { icon: '🎸', title: 'Live Music', desc: 'Wednesdays to Thursdays — live performances by indie artists and jazz ensembles.', day: 'Wed & Thu' },
    { icon: '🥂', title: 'VIP Sundowns', desc: "Sunday evenings reserved for elite experiences — champagne, sunset, and the city's finest crowd.", day: 'Every Sunday' },
    { icon: '🎉', title: 'Private Events', desc: 'Birthdays, anniversaries, corporate parties — curated exclusively for you and your guests.', day: 'By Booking' },
  ];

  return (
    <section id="events" className="section events-section" aria-labelledby="events-heading">
      <div className="events-bg">
        <img src="/images/events_nightlife.jpg" alt="Events and nightlife at The Secret Place" loading="lazy" />
        <div className="events-overlay"></div>
      </div>
      <div className="container">
        <div className="section-header light">
          <span className="section-tag">Every Night Is An Event</span>
          <h2 id="events-heading" className="section-title">Nightlife & Events</h2>
          <p className="section-desc light">We don't do ordinary evenings. Every night at The Secret Place is an experience crafted for the senses.</p>
        </div>
        <div className="events-grid">
          {eventsData.map((evt, idx) => (
            <div className="event-card" data-aos="fade-up" key={idx}>
              <div className="event-icon">{evt.icon}</div>
              <h3>{evt.title}</h3>
              <p>{evt.desc}</p>
              <span className="event-day">{evt.day}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
