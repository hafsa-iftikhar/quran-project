import { Link } from 'react-router-dom'
import './Footer.css'

const EXPLORE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Books & Catalogue', to: '/products' },
  { label: 'Contact', to: '/contact' },
]

const APP_LINKS = [
  { label: 'The Quran Project App', to: '/apps/quran-project-app' },
  { label: 'Muslim Prayer App', to: '/apps/muslim-prayer-app' },
  { label: 'Umrah & Hajj Guide', to: '/apps/umrah-hajj-guide' },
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

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10 9.5 5 2.5-5 2.5v-5Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

function XSocialIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 4l16 16M20 4 4 20" strokeLinecap="round" />
    </svg>
  )
}

function LinkArrow() {
  return (
    <span className="footer-link-arrow" aria-hidden="true">
      &rarr;
    </span>
  )
}

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer" aria-label="Site Footer">
      <div className="site-footer-inner">
        <div className="site-footer-top">
          {/* Brand + Socials */}
          <div className="footer-brand-col">
            <p className="footer-eyebrow">The Quran Project</p>
            <h2 className="footer-brand-title">Clear Guidance &amp; Study</h2>
            <p className="footer-brand-desc">
              Thoughtfully translated editions, study guides, and companion
              mobile resources crafted for clear reading and reflection.
            </p>

            <div className="footer-socials" aria-label="Social Media Links">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
              >
                <span className="footer-social-icon" aria-hidden="true">
                  <InstagramIcon />
                </span>
                <span>Instagram</span>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
              >
                <span className="footer-social-icon" aria-hidden="true">
                  <YouTubeIcon />
                </span>
                <span>YouTube</span>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
              >
                <span className="footer-social-icon" aria-hidden="true">
                  <XSocialIcon />
                </span>
                <span>X / Twitter</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="footer-links-col">
            <h3 className="footer-col-heading">Explore</h3>
            <ul className="footer-link-list">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="footer-link">
                    <LinkArrow />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Apps & Guides Links */}
          <div className="footer-links-col">
            <h3 className="footer-col-heading">Apps &amp; Guides</h3>
            <ul className="footer-link-list">
              {APP_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="footer-link">
                    <LinkArrow />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column (Email, Phone, Location) */}
          <div className="footer-contact-col">
            <h3 className="footer-col-heading">Contact</h3>
            <ul className="footer-contact-list" aria-label="Contact Information">
              <li>
                <a href="mailto:info@thequranproject.org" className="footer-contact-item">
                  <span className="footer-inline-icon" aria-hidden="true">
                    <MailIcon />
                  </span>
                  <span>info@quranproject.org</span>
                </a>
              </li>
              <li>
                <a href="tel:+923000000000" className="footer-contact-item">
                  <span className="footer-inline-icon" aria-hidden="true">
                    <PhoneIcon />
                  </span>
                  <span>0800 228 9421</span>
                </a>
              </li>
              <li>
                <div className="footer-contact-item">
                  <span className="footer-inline-icon" aria-hidden="true">
                    <LocationIcon />
                  </span>
                  <span>The Qur’ān Project, PO BOX 13976, Birmingham, B11 9DQ, United Kingdom</span>
                </div>
              </li>
            </ul>
            <p className="footer-contact-note">
              Reach out for print editions, bulk inquiries, or general questions.
            </p>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} The Quran Project. All rights reserved.
          </p>
          <div className="footer-legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-of-service">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}