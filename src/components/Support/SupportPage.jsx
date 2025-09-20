import React, { useState } from 'react';
import DashboardHeader from '../Dashboard/DashboardHeader';
import { useTheme } from '../../context/ThemeContext';
import './SupportPage.css';

const SupportPage = () => {
  const { theme } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('supportInquiry', JSON.stringify({ name, email, message }));
    setSubmitted(true);
  };

  return (
    <div style={{ minHeight: '100vh', background: theme }}>
      <DashboardHeader />
      <div className="support-page-centered">
        <h2>Support</h2>
        {submitted ? (
          <div className="thank-you-message">
            <h3>Thank you for your inquiry!</h3>
            <p>We will get back to you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="support-form">
            <div className="form-group">
              <label htmlFor="name">Name:</label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="off"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="off"
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message:</label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={5}
              />
            </div>
            <button type="submit" className="support-btn">Submit</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default SupportPage;