import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './PrivacyPolicy.css'

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="legal-page">
      <div className="legal-container">
        <nav className="legal-breadcrumb" aria-label="Breadcrumb">
          <Link to="/" className="legal-back-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M19 12H5" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            <span>Back to Home</span>
          </Link>
          <span className="legal-crumb-sep">/</span>
          <span className="legal-crumb-current">Privacy Policy</span>
        </nav>

        <header className="legal-header">
          <p className="legal-eyebrow">Legal &amp; Governance</p>
          <h1 className="legal-title">Privacy Policy</h1>
          <p className="legal-updated">Last updated: 22/01/2026</p>
        </header>

        <article className="legal-card">
          <section className="legal-section">
            <p>
              This Privacy Policy explains how The Qur&apos;an Project collects, uses,
              discloses, and protects your information when you use our website and any
              related mobile applications published on Google Play.
            </p>
            <p>
              By using our website or application, you agree to the collection and use of
              information in accordance with this Privacy Policy.
            </p>
          </section>

          <section className="legal-section">
            <h2>Information We Collect</h2>
            <p>We may collect the following types of information:</p>

            <div className="legal-subsection">
              <h3>Personal information</h3>
              <p>
                This may include information such as your name, email address, postal
                address, or other contact details when you voluntarily provide them, for
                example when you fill in a form, make a donation, create an account, or
                contact us.
              </p>
            </div>

            <div className="legal-subsection">
              <h3>Usage information</h3>
              <p>
                We may collect information about how you use our website or app, such as
                pages visited, features used, time and date of access, device type,
                operating system, browser type, and IP address.
              </p>
            </div>

            <div className="legal-subsection">
              <h3>Device information</h3>
              <p>
                Our app may collect limited device information such as device model,
                operating system version, and unique identifiers required for app
                functionality, analytics, or security.
              </p>
            </div>
          </section>

          <section className="legal-section">
            <h2>How We Use Your Information</h2>
            <p>We use the information we collect for purposes including:</p>
            <ul className="legal-list">
              <li>To provide and maintain our website and app</li>
              <li>To improve functionality, performance, and user experience</li>
              <li>To respond to enquiries or support requests</li>
              <li>To process donations or other transactions where applicable</li>
              <li>To comply with legal or regulatory obligations</li>
              <li>To protect against fraud, abuse, or security risks</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Data Sharing and Disclosure</h2>
            <p className="legal-highlight">We do not sell your personal data.</p>
            <p>We may share information only in the following circumstances:</p>
            <ul className="legal-list">
              <li>
                With service providers who assist us in operating the website or app, such
                as hosting, analytics, payment processing, or email services, under strict
                confidentiality obligations
              </li>
              <li>If required by law, regulation, or legal process</li>
              <li>
                To protect the rights, property, or safety of our organisation, users, or
                others
              </li>
            </ul>
            <p>
              All third parties are required to handle your data in a manner consistent
              with this Privacy Policy.
            </p>
          </section>

          <section className="legal-section">
            <h2>Data Retention</h2>
            <p>
              We retain personal information only for as long as necessary to fulfil the
              purposes outlined in this Privacy Policy, unless a longer retention period is
              required or permitted by law.
            </p>
          </section>

          <section className="legal-section">
            <h2>Security</h2>
            <p>
              We take reasonable and appropriate measures to protect your personal
              information from unauthorised access, alteration, disclosure, or
              destruction. However, no method of transmission over the internet or
              electronic storage is completely secure.
            </p>
          </section>

          <section className="legal-section">
            <h2>Your Rights</h2>
            <p>
              Depending on your location, you may have rights under data protection laws,
              including the right to access, correct, or delete your personal information,
              or to object to certain types of processing.
            </p>
            <p>You may contact us at any time to exercise these rights.</p>
          </section>

          <section className="legal-section">
            <h2>Children&rsquo;s Privacy</h2>
            <p>
              Our website and app are not directed at children under the age of 13. We do
              not knowingly collect personal information from children. If you believe a
              child has provided us with personal information, please contact us so we can
              take appropriate action.
            </p>
          </section>

          <section className="legal-section">
            <h2>Third-Party Services</h2>
            <p>
              Our app may include links to third-party websites or services. We are not
              responsible for the privacy practices of those third parties, and we
              encourage you to review their privacy policies separately.
            </p>
          </section>

          <section className="legal-section">
            <h2>Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be
              posted on this page, and the updated date will be shown at the top.
              Continued use of the website or app after changes are made constitutes
              acceptance of the revised policy.
            </p>
          </section>

          <section className="legal-section legal-contact">
            <h2>Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or how we handle your
              data, you can contact us at:
            </p>
            <p className="legal-contact-email">
              Email:{' '}
              <a href="mailto:info@quranproject.org">info@quranproject.org</a>
            </p>
          </section>
        </article>
      </div>
    </main>
  )
}