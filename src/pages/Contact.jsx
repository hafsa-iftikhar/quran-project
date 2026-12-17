import { useState } from 'react'
import './Contact.css'

const INQUIRY_TOPICS = [
  'General Question',
  'Free / Single Copy Request',
  'Bulk & Mosque Distribution',
  'Wholesale & Bookshop Orders',
  'App & Digital Support',
  'Media & Partnerships',
]

const FAQS = [
  {
    q: 'How can I request copies for a mosque, school, or community event?',
    a: 'Select "Bulk & Mosque Distribution" in the form and share your organization name, shipping postcode, and estimated quantity. Our team will coordinate available stock and dispatch options.',
  },
  {
    q: 'Do you ship printed editions internationally?',
    a: 'Yes. While our primary distribution hub is in Birmingham, UK, we arrange international parcels and pallet shipments depending on destination and order volume.',
  },
  {
    q: 'Where can I download digital PDFs and companion apps?',
    a: 'All free study PDFs are available on our Products page, and our mobile applications can be accessed directly from the Apps & Guides section in the navigation menu.',
  },
  {
    q: 'How quickly does the team respond to messages?',
    a: 'We aim to reply to all email and form inquiries within 1–2 working days. For urgent dispatch matters, you can call our UK freephone line during business hours.',
  },
]

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
      />
    </svg>
  )
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21s-7-5.35-7-11.5a7 7 0 0 1 14 0C19 15.65 12 21 12 21z"
      />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3.2 2" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  )
}

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    topic: INQUIRY_TOPICS[0],
    organization: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [openFaq, setOpenFaq] = useState(0)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (submitted) setSubmitted(false)
    if (submitError) setSubmitError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError('')

    try {
      const endpoint = import.meta.env.VITE_MAIL_ENDPOINT || '/api/send-mail.php'
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'contact',
          ...formData,
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Failed to send message.')
      }

      setSubmitted(true)
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="contact-page">
      {/* Hero Section — matching Products hero aesthetic & 3D folio animations */}
      <section className="contact-hero" aria-labelledby="contact-hero-title">
        <div className="contact-hero-inner">
          <p className="contact-eyebrow">Get In Touch</p>
          <h1 id="contact-hero-title" className="contact-title">
            Connect With Us
          </h1>
          <p className="contact-subtitle">
            Whether you are requesting translated editions for your community,
            inquiring about wholesale distribution, or seeking guidance on our
            study resources, our team is here to assist.
          </p>
        </div>
      </section>

      {/* Quick Contact Cards Strip */}
      <section className="contact-cards-section" aria-label="Direct Contact Methods">
        <div className="contact-container">
          <div className="contact-cards-grid">
            <a href="mailto:info@quranproject.org" className="contact-info-card">
              <div className="contact-card-icon">
                <MailIcon />
              </div>
              <span className="contact-card-label">Email Desk</span>
              <h2 className="contact-card-value">info@quranproject.org</h2>
              <p className="contact-card-hint">
                For general inquiries, study resources &amp; digital support
              </p>
            </a>

            <a href="tel:+448002289421" className="contact-info-card">
              <div className="contact-card-icon">
                <PhoneIcon />
              </div>
              <span className="contact-card-label">UK Freephone</span>
              <h2 className="contact-card-value">0800 228 9421</h2>
              <p className="contact-card-hint">
                Speak directly with our distribution &amp; order team
              </p>
            </a>

            <div className="contact-info-card">
              <div className="contact-card-icon">
                <LocationIcon />
              </div>
              <span className="contact-card-label">Postal Address</span>
              <h2 className="contact-card-value">Birmingham, UK</h2>
              <p className="contact-card-hint">
                The Qur&rsquo;&#257;n Project, PO BOX 13976, Birmingham, B11 9DQ
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Editorial Split: Inquiry Form + Office Details */}
      <section className="contact-main-section" aria-labelledby="contact-form-heading">
        <div className="contact-container">
          <div className="contact-split-grid">
            {/* Left Side: Editorial Context & Guidelines */}
            <aside className="contact-editorial">
              <p className="contact-section-kicker">Correspondence</p>
              <h2 id="contact-form-heading" className="contact-section-title">
                Send a Message to Our Team
              </h2>
              <p className="contact-section-lead">
                Every message is reviewed by our UK coordination team. Please
                include relevant details such as your city, organization, or
                edition title so we can respond accurately.
              </p>

              <div className="contact-detail-blocks">
                <div className="contact-detail-box">
                  <div className="contact-detail-head">
                    <span className="contact-detail-icon">
                      <ClockIcon />
                    </span>
                    <h3>Response &amp; Office Hours</h3>
                  </div>
                  <p>
                    Monday &ndash; Friday: 9:30 AM &ndash; 5:30 PM (GMT)
                    <br />
                    Typical email turnaround: within 1&ndash;2 working days.
                  </p>
                </div>

                <div className="contact-detail-box">
                  <div className="contact-detail-head">
                    <span className="contact-detail-icon">
                      <LocationIcon />
                    </span>
                    <h3>Registered Mailing Address</h3>
                  </div>
                  <p>
                    The Qur&rsquo;&#257;n Project
                    <br />
                    PO BOX 13976, Birmingham, B11 9DQ
                    <br />
                    United Kingdom
                  </p>
                </div>
              </div>

              <div className="contact-quote-card">
                <p>
                  &ldquo;Dedicated to presenting the message of the Qur&rsquo;&#257;n
                  with clarity, accuracy, and accessible study notes for readers
                  around the world.&rdquo;
                </p>
                <span>&mdash; The Qur&rsquo;&#257;n Project Team</span>
              </div>
            </aside>

            {/* Right Side: Interactive Form Card */}
            <div className="contact-form-card">
              <div className="contact-form-header">
                <h3>Inquiry Form</h3>
                <p>Fields marked with * are required.</p>
              </div>

              {submitted ? (
                <div className="contact-success-banner" role="status">
                  <div className="contact-success-icon">
                    <CheckIcon />
                  </div>
                  <h4>Thank you, {formData.fullName || 'Friend'}!</h4>
                  <p>
                    Your message regarding <strong>{formData.topic}</strong> has
                    been sent. Our team will get back to you at{' '}
                    <strong>{formData.email}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    className="contact-reset-btn"
                    onClick={() => {
                      setFormData({
                        fullName: '',
                        email: '',
                        phone: '',
                        topic: INQUIRY_TOPICS[0],
                        organization: '',
                        message: '',
                      })
                      setSubmitted(false)
                      setSubmitError('')
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-form-row">
                    <div className="contact-field">
                      <label htmlFor="fullName">Full Name *</label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        placeholder="e.g. Yusuf Rahman"
                        value={formData.fullName}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="contact-field">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="contact-form-row">
                    <div className="contact-field">
                      <label htmlFor="phone">Phone Number (Optional)</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+44 7700 900077"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="contact-field">
                      <label htmlFor="topic">Subject / Inquiry Type *</label>
                      <select
                        id="topic"
                        name="topic"
                        value={formData.topic}
                        onChange={handleChange}
                      >
                        {INQUIRY_TOPICS.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="contact-field">
                    <label htmlFor="organization">
                      Mosque / Organization / Bookshop (Optional)
                    </label>
                    <input
                      id="organization"
                      name="organization"
                      type="text"
                      placeholder="Organization name & city"
                      value={formData.organization}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="message">Your Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      required
                      placeholder="Write your message, edition title, or quantity details here..."
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>

                  {submitError && (
                    <p role="alert">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="contact-submit-btn"
                    disabled={isSubmitting}
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    <span aria-hidden="true">&rsaquo;</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="contact-faq-section" aria-labelledby="contact-faq-heading">
        <div className="contact-container contact-faq-wrap">
          <div className="contact-faq-header">
            <p className="contact-section-kicker">Helpful Answers</p>
            <h2 id="contact-faq-heading" className="contact-section-title">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="contact-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={item.q}
                  className={`contact-faq-item ${isOpen ? 'open' : ''}`}
                >
                  <button
                    type="button"
                    className="contact-faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="contact-faq-toggle" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="contact-faq-answer">
                      <p>{item.a}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}