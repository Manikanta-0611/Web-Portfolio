import React, { useState } from 'react';
import { Send, Loader2, Mail, User, MessageSquare, Tag } from 'lucide-react';
import Toast from './Toast';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState({ message: '', type: 'success' });
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setFieldErrors({});

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setToast({
          message: data.message || 'Your message has been sent successfully!',
          type: 'success'
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        if (data.errors && Array.isArray(data.errors)) {
          const errorsObj = {};
          data.errors.forEach((err) => {
            errorsObj[err.field] = err.message;
          });
          setFieldErrors(errorsObj);
        }
        setToast({
          message: data.message || 'Failed to submit contact form. Please try again.',
          type: 'error'
        });
      }
    } catch (err) {
      console.error('Network Error:', err);
      setToast({
        message: 'Could not connect to the backend server. Make sure your Express server is running on port 5000.',
        type: 'error'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="section-block">
      <div className="section-title-wrap">
        <h2 className="section-title">
          <Send size={24} /> Get In Touch
        </h2>
      </div>

      <div className="contact-form-card">
        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-main-primary)' }}>
          Send a Professional Inquiry
        </h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-main-secondary)', marginBottom: '1.5rem' }}>
          Interested in discussing a project, consultation, or technical opportunity? Fill out the form below to transmit a message directly to my inbox and database.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {/* Name Input */}
            <div className="form-group">
              <label htmlFor="name" className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <User size={14} /> Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Sarah Jenkins"
                required
                disabled={isLoading}
                className="form-input"
                style={{ borderColor: fieldErrors.name ? '#dc2626' : undefined }}
              />
              {fieldErrors.name && (
                <span style={{ fontSize: '0.8rem', color: '#dc2626' }}>{fieldErrors.name}</span>
              )}
            </div>

            {/* Email Input */}
            <div className="form-group">
              <label htmlFor="email" className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Mail size={14} /> Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="s.jenkins@company.com"
                required
                disabled={isLoading}
                className="form-input"
                style={{ borderColor: fieldErrors.email ? '#dc2626' : undefined }}
              />
              {fieldErrors.email && (
                <span style={{ fontSize: '0.8rem', color: '#dc2626' }}>{fieldErrors.email}</span>
              )}
            </div>

            {/* Subject Input */}
            <div className="form-group form-group-full">
              <label htmlFor="subject" className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Tag size={14} /> Subject / Inquiry Topic
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g., Enterprise Architecture Consultation / Project Request"
                disabled={isLoading}
                className="form-input"
                style={{ borderColor: fieldErrors.subject ? '#dc2626' : undefined }}
              />
              {fieldErrors.subject && (
                <span style={{ fontSize: '0.8rem', color: '#dc2626' }}>{fieldErrors.subject}</span>
              )}
            </div>

            {/* Message Input */}
            <div className="form-group form-group-full">
              <label htmlFor="message" className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <MessageSquare size={14} /> Message Content *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Please describe your project, technical requirements, or inquiry..."
                required
                disabled={isLoading}
                className="form-textarea"
                style={{ borderColor: fieldErrors.message ? '#dc2626' : undefined }}
              />
              {fieldErrors.message && (
                <span style={{ fontSize: '0.8rem', color: '#dc2626' }}>{fieldErrors.message}</span>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary"
            style={{ minWidth: '180px', justifyContent: 'center' }}
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="spin" style={{ animation: 'spin 1s linear infinite' }} />
                Transmitting...
              </>
            ) : (
              <>
                <Send size={18} /> Send Message
              </>
            )}
          </button>
        </form>
      </div>

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />
    </section>
  );
}
