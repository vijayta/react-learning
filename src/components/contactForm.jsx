import React, { useState } from 'react';
import './contactForm.css';

function ContactForm() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState('');

  // simple unique id using current time + random number
  function createId() {
    return Date.now() + Math.floor(Math.random() * 1000);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (firstName.trim() === '') {
      newErrors.firstName = 'First Name is required';
    }

    if (lastName.trim() === '') {
      newErrors.lastName = 'Last Name is required';
    }

    if (email.trim() === '') {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Email format is invalid';
    }

    setErrors(newErrors);

    // if there are errors, stop here
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const newContact = {
      id: createId(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
    };

    setContacts(function (oldContacts) {
      return [...oldContacts, newContact];
    });

    // clear the form
    setFirstName('');
    setLastName('');
    setEmail('');
    setErrors({});
  }

  function deleteContact(id) {
    setContacts(function (oldContacts) {
      return oldContacts.filter(function (contact) {
        return contact.id !== id;
      });
    });
  }

  // filter contacts on every keypress (search updates as you type)
  const filteredContacts = contacts.filter(function (contact) {
    const term = search.toLowerCase();

    return (
      contact.firstName.toLowerCase().includes(term) ||
      contact.lastName.toLowerCase().includes(term) ||
      contact.email.toLowerCase().includes(term)
    );
  });

  return (
    <div className="contact-page">
      <h1>Contact Form</h1>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>First Name</label>
          <input
            type="text"
            value={firstName}
            onChange={function (e) {
              setFirstName(e.target.value);
            }}
          />
          {errors.firstName && <p className="error">{errors.firstName}</p>}
        </div>

        <div className="form-group">
          <label>Last Name</label>
          <input
            type="text"
            value={lastName}
            onChange={function (e) {
              setLastName(e.target.value);
            }}
          />
          {errors.lastName && <p className="error">{errors.lastName}</p>}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="text"
            value={email}
            onChange={function (e) {
              setEmail(e.target.value);
            }}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <button type="submit" className="save-btn">
          Save Contact
        </button>
      </form>

      <div className="search-box">
        <label>Search Contacts</label>
        <input
          type="text"
          placeholder="Search by first name, last name or email"
          value={search}
          onChange={function (e) {
            setSearch(e.target.value);
          }}
        />
      </div>

      <h2>Contacts List</h2>

      {filteredContacts.length === 0 && (
        <p className="no-contacts">No contacts found.</p>
      )}

      <div className="contacts-list">
        {filteredContacts.map(function (contact) {
          return (
            <div className="contact-card" key={contact.id}>
              <p>
                <strong>ID:</strong> {contact.id}
              </p>
              <p>
                <strong>First Name:</strong> {contact.firstName}
              </p>
              <p>
                <strong>Last Name:</strong> {contact.lastName}
              </p>
              <p>
                <strong>Email:</strong> {contact.email}
              </p>
              <button
                className="delete-btn"
                onClick={function () {
                  deleteContact(contact.id);
                }}
              >
                Delete
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ContactForm;
