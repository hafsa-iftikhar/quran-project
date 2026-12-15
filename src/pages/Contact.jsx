import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Contact.css'

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  inquiryType: 'General & Reader Inquiry',
  message: '',
}

export default function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData(INITIAL_FORM)
  }

  return (
    <main className="contact-page" aria-labelledby="contact-page-title">
      {/* Editorial Header */}
      <header className="contact-hero">
        <div className="contact-container">
          <p className="contact-eyebrow">Editorial Desk &amp; Reader Support</p>
          <h1 id="contact-page-title" className="contact-title">
            Contact Us <span aria-hidden="true">/</span>
          </h1>
          <p className="contact-subtitle">
            Reach out for print edition questions, bulk or institutional orders,
            companion app assistance, or direct correspondence with our team.
          </p>
        </div>
      </header>

      {/* Main Split Section: Details + Inquiry Form */}
      <section className="contact-main-section" aria-label="Contact Details and Form">
        <div className="contact-container contact-grid">
          {/* Left Column: Editorial & Direct Channels */}
          <aside className="contact-info-col" aria-label="Contact Information">
            <div className="contact-info-block">
              <p className="contact-block-label">01 / Direct Correspondence</p>
              <h2 className="contact-block-heading">How We Can Help</h2>
              <p className="contact-block-copy">
                Whether you are inquiring about an upcoming print run, organizing
                study circle or gift copies, or looking for partnership details,
                share your note using the form and our team will respond promptly.
              </p>
            </div>

            <div className="contact-channels">
              <div className="contact-channel-item">
                <span className="contact-channel-key">Editorial &amp; Editions</span>
                <a
                  href="mailto:inquiries@quranproject.example"
                  className="contact-channel-value"
                >
                  inquiries@quranproject.example
                </a>
              </div>

              <div className="contact-channel-item">
                <span className="contact-channel-key">Bulk &amp; Institutional</span>
                <span className="contact-channel-value">
                  Study circles, schools, mosques &amp; gift sets
                </span>
              </div>

              <div className="contact-channel-item">
                <span className="contact-channel-key">Response Window</span>
                <span className="contact-channel-value">
                  Monday – Friday, 9:00 AM – 5:00 PM
                </span>
              </div>
            </div>

            <div className="contact-quick-links">
              <Link to="/products" className="contact-text-link">
                Browse Editions <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link to="/apps" className="contact-text-link">
                Explore Companion Apps <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </aside>

          {/* Right Column: Contact Form */}
          <div className="contact-form-col">
            <div className="contact-form-card">
              <div className="contact-form-header">
                <p className="contact-form-eyebrow">Send a Message</p>
                <h2 className="contact-form-heading">Direct Inquiry Form</h2>
              </div>

              {submitted && (
                <div className="contact-alert" role="status" aria-live="polite">
                  Thank you—your inquiry has been recorded. Our team will follow
                  up with you soon.
                </div>
              )}

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-field-group">
                  <label htmlFor="contact-name" className="contact-label">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="contact-input"
                  />
                </div>

                <div className="contact-form-row">
                  <div className="contact-field-group">
                    <label htmlFor="contact-email" className="contact-label">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="contact-input"
                    />
                  </div>

                  <div className="contact-field-group">
                    <label htmlFor="contact-phone" className="contact-label">
                      Phone Number (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={handleChange}
                      className="contact-input"
                    />
                  </div>
                </div>

                <div className="contact-field-group">
                  <label htmlFor="contact-topic" className="contact-label">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    className="contact-input contact-select"
                  >
                    <option value="General & Reader Inquiry">
                      General &amp; Reader Inquiry
                    </option>
                    <option value="Bulk, Gift or Institutional Orders">
                      Bulk, Gift or Institutional Orders
                    </option>
                    <option value="Print Editions & Availability">
                      Print Editions &amp; Availability
                    </option>
                    <option value="Companion Mobile Apps">
                      Companion Mobile Apps
                    </option>
                    <option value="Press & Partnerships">
                      Press &amp; Partnerships
                    </option>
                  </select>
                </div>

                <div className="contact-field-group">
                  <label htmlFor="contact-message" className="contact-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    required
                    placeholder="Share details about your question, edition interest, or order quantity..."
                    value={formData.message}
                    onChange={handleChange}
                    className="contact-textarea"
                  />
                </div>

                <button type="submit" className="contact-submit-btn">
                  Submit Inquiry <span aria-hidden="true">&rarr;</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}