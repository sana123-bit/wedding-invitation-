import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import RSVPForm from './RSVPForm';
import './InvitationPage.css';

const InvitationPage = () => {
  const [showRSVP, setShowRSVP] = useState(false);
  const [attendanceChoice, setAttendanceChoice] = useState('');
  const navigate = useNavigate();

  const { ref: heroRef, inView: heroInView } = useInView({ threshold: 0.3 });
  const { ref: detailsRef, inView: detailsInView } = useInView({ threshold: 0.3 });
  const { ref: rsvpRef, inView: rsvpInView } = useInView({ threshold: 0.3 });

  const handleAttendanceChoice = (choice) => {
    setAttendanceChoice(choice);
    setShowRSVP(true);
  };

  const handleFormSubmit = (formData) => {
    navigate('/gift', { state: { guestData: formData, attendance: attendanceChoice } });
  };

  const openMap = () => {
    window.open('https://maps.google.com/?q=Wedding+Venue+Location', '_blank');
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="invitation-page">
      <section className="hero-section" ref={heroRef}>
        <div className="container">
          <div className={`hero-content ${heroInView ? 'fade-in' : ''}`}>
            <h1 className="couple-names fade-in text-shadow">Sarah & Ali</h1>
            <div className="wedding-date fade-in-delay text-shadow">
              <h2>September 15, 2025</h2>
              <p>8:00 PM</p>
            </div>
            <div className="invitation-text fade-in-delay-2">
              <p className="text-shadow">
                Together with our families, we joyfully invite you to celebrate our wedding day.
                Your presence would make our special day even more meaningful.
              </p>
            </div>
            <div className="scroll-indicator fade-in-delay-3">
              <div className="scroll-arrow floating-animation">↓</div>
              <p>Scroll for details</p>
            </div>
          </div>
        </div>
      </section>

      <section className="details-section" ref={detailsRef}>
        <div className="container">
          <div className={`details-content gradient-overlay ${detailsInView ? 'scroll-reveal visible' : 'scroll-reveal'}`}>
            <div className="location-info">
              <h3 className="text-shadow">Location</h3>
              <p className="venue-name">Grand Ballroom, The Plaza Hotel</p>
              <p className="venue-address">123 Wedding Street, City, State 12345</p>
              <button 
                className="map-button button-hover gradient-overlay"
                onClick={openMap}
              >
                📍 View on Map
              </button>
            </div>
            
            <div className="guest-info">
              <div className="guest-count">
                <h4>Invitation for 2 Guests</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rsvp-section" ref={rsvpRef}>
        <div className="container">
          {!showRSVP ? (
            <div className={`rsvp-choice gradient-overlay ${rsvpInView ? 'scroll-reveal visible' : 'scroll-reveal'}`}>
              <h3 className="text-shadow">Will you be attending?</h3>
              <div className="choice-buttons">
                <button 
                  className="attend-button button-hover pulse-animation"
                  onClick={() => handleAttendanceChoice('attending')}
                >
                  ✓ Can Attend
                </button>
                <button 
                  className="decline-button button-hover"
                  onClick={() => handleAttendanceChoice('not-attending')}
                >
                  ✗ Can't Attend
                </button>
              </div>
            </div>
          ) : (
            <RSVPForm 
              attendanceChoice={attendanceChoice}
              onSubmit={handleFormSubmit}
            />
          )}
        </div>
      </section>
    </div>
  );
};

export default InvitationPage;