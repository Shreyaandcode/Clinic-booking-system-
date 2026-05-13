import React, { useState } from 'react';
import './BookingForm.css';

const BookingForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    date: '',
    time: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic Validation
    if (!formData.fullName || !formData.email || !formData.phone || !formData.date || !formData.time) {
      setError('Please fill in all fields.');
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);
    console.log('Appointment Details:', formData);
  };

  if (submitted) {
    return (
      <div className="confirmation-card">
        <h2>✅ Appointment Confirmed!</h2>
        <p>Thank you, <strong>{formData.fullName}</strong>.</p>
        <p>Your appointment is scheduled for <strong>{formData.date}</strong> at <strong>{formData.time}</strong>.</p>
        <button onClick={() => setSubmitted(false)}>Book Another</button>
      </div>
    );
  }

  return (
    <div className="form-container">
      <h2>Clinic Appointment Form</h2>
      {error && <p className="error-msg">{error}</p>}
      
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Full Name</label>
          <input 
            type="text" name="fullName" 
            value={formData.fullName} onChange={handleChange} 
            placeholder="Enter your name" 
          />
        </div>

        <div className="input-group">
          <label>Email</label>
          <input 
            type="email" name="email" 
            value={formData.email} onChange={handleChange} 
            placeholder="example@mail.com" 
          />
        </div>

        <div className="input-group">
          <label>Phone Number</label>
          <input 
            type="tel" name="phone" 
            value={formData.phone} onChange={handleChange} 
            placeholder="Your phone number" 
          />
        </div>

        <div className="row">
          <div className="input-group">
            <label>Appointment Date</label>
            <input 
              type="date" name="date" 
              value={formData.date} onChange={handleChange} 
            />
          </div>

          <div className="input-group">
            <label>Appointment Time</label>
            <input 
              type="time" name="time" 
              value={formData.time} onChange={handleChange} 
            />
          </div>
        </div>

        <button type="submit" className="submit-btn">Book Appointment</button>
      </form>
    </div>
  );
};

export default BookingForm;