import { useState, useRef, useEffect } from 'react';

export default function Reservation() {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const dateInputRef = useRef(null);

  useEffect(() => {
    if (dateInputRef.current) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      dateInputRef.current.setAttribute('min', `${yyyy}-${mm}-${dd}`);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!e.target.checkValidity()) {
      e.target.reportValidity();
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      e.target.reset();
      setTimeout(() => setSuccess(false), 5000);
    }, 1400);
  };

  return (
    <section id="reservation" className="section reservation-section" aria-labelledby="reservation-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Secure Your Evening</span>
          <h2 id="reservation-heading" className="section-title">Reserve Your Table</h2>
          <p className="section-desc">Join a world of exclusive dining. Fill in your details and we'll confirm your reservation personally.</p>
        </div>
        <div className="reservation-wrap">
          <form className="reservation-form" id="reservation-form" noValidate onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="res-name">Full Name</label>
                <input type="text" id="res-name" name="name" placeholder="Your Name" required autoComplete="name" />
              </div>
              <div className="form-group">
                <label htmlFor="res-phone">Phone Number</label>
                <input type="tel" id="res-phone" name="phone" placeholder="+91 00000 00000" required autoComplete="tel" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="res-date">Date</label>
                <input type="date" id="res-date" name="date" required ref={dateInputRef} />
              </div>
              <div className="form-group">
                <label htmlFor="res-time">Time</label>
                <select id="res-time" name="time" required defaultValue="">
                  <option value="" disabled>Select Time</option>
                  <option>6:00 PM</option>
                  <option>6:30 PM</option>
                  <option>7:00 PM</option>
                  <option>7:30 PM</option>
                  <option>8:00 PM</option>
                  <option>8:30 PM</option>
                  <option>9:00 PM</option>
                  <option>9:30 PM</option>
                  <option>10:00 PM</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="res-guests">Number of Guests</label>
                <select id="res-guests" name="guests" required defaultValue="">
                  <option value="" disabled>Select Guests</option>
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4 Guests</option>
                  <option>5–8 Guests</option>
                  <option>9–15 Guests</option>
                  <option>16+ Guests (Private Event)</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="res-occasion">Occasion (Optional)</label>
                <select id="res-occasion" name="occasion" defaultValue="">
                  <option value="" disabled>Select Occasion</option>
                  <option>Birthday</option>
                  <option>Anniversary</option>
                  <option>Date Night</option>
                  <option>Corporate Dinner</option>
                  <option>Private Party</option>
                  <option>Just Visiting</option>
                </select>
              </div>
            </div>
            <div className="form-group full">
              <label htmlFor="res-message">Special Requests</label>
              <textarea id="res-message" name="message" rows="4" placeholder="Any dietary requirements, seating preferences, or special notes..."></textarea>
            </div>
            {!success && (
              <button type="submit" className="btn btn-gold full-btn" disabled={loading}>
                <span className="btn-text">{loading ? 'Confirming...' : 'Confirm Reservation'}</span>
                {!loading && <span className="btn-icon">✦</span>}
              </button>
            )}
            <div className={`form-success ${success ? 'show' : ''}`} aria-live="polite">
              <span>✦</span> Your reservation has been received! We'll confirm shortly. <span>✦</span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
