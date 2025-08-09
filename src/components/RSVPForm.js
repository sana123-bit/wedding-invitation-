import React, { useState } from 'react';
import './RSVPForm.css';

const RSVPForm = ({ attendanceChoice, onSubmit }) => {
  const [formData, setFormData] = useState({
    guest1: {
      name: ''
    },
    guest2: {
      name: ''
    }
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (guestNumber, value) => {
    setFormData(prev => ({
      ...prev,
      [guestNumber]: {
        name: value
      }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      onSubmit(formData);
      setIsSubmitting(false);
    }, 1000);
  };

  const isAttending = attendanceChoice === 'attending';

  return (
    <div className="rsvp-form-container fade-in">
      <div className="rsvp-form gradient-overlay">
        <h3 className="text-shadow">
          {isAttending ? 'Great! We can\'t wait to celebrate with you!' : 'We\'ll miss you, but thanks for letting us know!'}
        </h3>
        
        <form onSubmit={handleSubmit} className="guest-form">
          <div className="guest-section">
            <h4>1st Guest</h4>
            <div className="form-group">
              <input
                type="text"
                placeholder="Full Name"
                value={formData.guest1.name}
                onChange={(e) => handleInputChange('guest1', e.target.value)}
                required
                className="form-input"
              />
            </div>
          </div>

          <div className="guest-section">
            <h4>2nd Guest (Optional)</h4>
            <div className="form-group">
              <input
                type="text"
                placeholder="Full Name"
                value={formData.guest2.name}
                onChange={(e) => handleInputChange('guest2', e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <button 
            type="submit" 
            className={`submit-button button-hover ${isSubmitting ? 'submitting' : ''}`}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="loading-spinner">⏳ Submitting...</span>
            ) : (
              isAttending ? 'Continue to Gift Page' : 'Complete RSVP'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RSVPForm;