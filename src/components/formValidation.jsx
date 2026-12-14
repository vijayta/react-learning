import React, { useState } from 'react';
import './formValidation.css';

const FormValidation = () => {
  const [loginId, setLoginId] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [timezone, setTimezone] = useState('');
  const [homePage, setHomePage] = useState('');
  const [aboutMe, setAboutMe] = useState('');
  const [notifications, setNotifications] = useState(false);

  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    // 1. Login Id - presence
    if (loginId.trim() === '') {
      newErrors.loginId = 'Login Id is required';
    }

    // 2. Email - presence and format
    if (email.trim() === '') {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Email format is invalid';
    }

    // 3. Name - presence
    if (name.trim() === '') {
      newErrors.name = 'Name is required';
    }

    // 4. Timezone - presence
    if (timezone === '') {
      newErrors.timezone = 'Timezone is required';
    }

    // 5. Home Page - presence and URL format
    if (homePage.trim() === '') {
      newErrors.homePage = 'Home Page is required';
    } else if (!/^https?:\/\/.+/i.test(homePage)) {
      newErrors.homePage = 'Home Page must be a valid URL (http:// or https://)';
    }

    // 6. About Me - length of 50 characters
    if (aboutMe.trim().length < 50) {
      newErrors.aboutMe = 'About Me must be at least 50 characters';
    }

    // 7. Receive Notifications - Accepted
    if (!notifications) {
      newErrors.notifications = 'You must accept to receive notifications';
    }

    setErrors(newErrors);

    // If no errors, clear the form
    if (Object.keys(newErrors).length === 0) {
      setLoginId('');
      setEmail('');
      setName('');
      setTimezone('');
      setHomePage('');
      setAboutMe('');
      setNotifications(false);
      setErrors({});
      alert('Form submitted successfully!');
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Login Id</label>
          <input
            type="text"
            value={loginId}
            onChange={(e) => setLoginId(e.target.value)}
          />
          {errors.loginId && <p className="error">{errors.loginId}</p>}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label>Timezone</label>
          <select
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
          >
            <option value="">Please select...</option>
            <option value="IST">IST (India)</option>
            <option value="EST">EST (US East)</option>
            <option value="PST">PST (US West)</option>
            <option value="GMT">GMT</option>
          </select>
          {errors.timezone && <p className="error">{errors.timezone}</p>}
        </div>

        <div className="form-group">
          <label>Home Page</label>
          <input
            type="text"
            value={homePage}
            onChange={(e) => setHomePage(e.target.value)}
          />
          {errors.homePage && <p className="error">{errors.homePage}</p>}
        </div>

        <div className="form-group">
          <label>About Me</label>
          <textarea
            rows="5"
            value={aboutMe}
            onChange={(e) => setAboutMe(e.target.value)}
          />
          {errors.aboutMe && <p className="error">{errors.aboutMe}</p>}
        </div>

        <div className="form-group">
          <label>Receive Notifications</label>
          <div className="checkbox-row">
            <input
              type="checkbox"
              id="notifications"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />
            <label htmlFor="notifications" className="checkbox-label">
              I want to receive notifications
            </label>
          </div>
          {errors.notifications && (
            <p className="error">{errors.notifications}</p>
          )}
        </div>

        <button type="submit" className="go-btn">
          Go
        </button>
      </form>
    </div>
  );
};

export default FormValidation;
