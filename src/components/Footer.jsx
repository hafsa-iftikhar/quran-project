import { Link } from 'react-router-dom'
import logoImg from '../assets/images/logo.png' // update with your actual file path/name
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

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/thequranproject/',
    variant: 'instagram',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@QuranProjectChannel',
    variant: 'youtube',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9A28.2 28.2 0 0 0 2 12a28.2 28.2 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.2 28.2 0 0 0 22 12a28.2 28.2 0 0 0-.4-4.8zM10.3 15.2V8.8l5.4 3.2-5.4 3.2z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/TheQuranProject/',
    variant: 'facebook',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.6 21v-8.2h2.8l.4-3.2h-3.2V7.6c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.8v3.2h2.8V21h3z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com',
    variant: 'x',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
        <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
      </svg>
    ),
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

function LinkArrow() {
  return (
    <span className="footer-link-arrow" aria-hidden="true">
      &rsaquo;
    </span>
  )
}

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer" aria-label="Site Footer">
      <div className="site-footer-inner">
        <div className="site-footer-top">
          {/* Brand + Circular Social Icons */}
          <div className="footer-brand-col">
            <div className="footer-brand-mark">
              <img src={logoImg} alt="" className="footer-brand-logo-img" />
              <span className="footer-brand-wordmark">THE QUR&rsquo;&#256;N PROJECT</span>
            </div>
            <h2 className="footer-brand-title">Clear Guidance &amp; Study</h2>
            <p className="footer-brand-desc">
              Thoughtfully translated editions, study guides, and companion
              mobile resources crafted for clear reading and reflection.
            </p>

            <div className="footer-socials" aria-label="Social Media Links">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.name}
                  title={item.name}
                  className={`footer-social-circle footer-social-${item.variant}`}
                >
                  {item.icon}
                </a>
              ))}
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

          {/* Contact Column */}
          <div className="footer-contact-col">
            <h3 className="footer-col-heading">Contact</h3>
            <ul className="footer-contact-list" aria-label="Contact Information">
              <li>
                <a href="mailto:info@quranproject.org" className="footer-contact-item">
                  <span className="footer-inline-icon" aria-hidden="true">
                    <MailIcon />
                  </span>
                  <span>info@quranproject.org</span>
                </a>
              </li>
              <li>
                <a href="tel:+448002289421" className="footer-contact-item">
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
                  <span>The Qur&rsquo;&#257;n Project, PO BOX 13976, Birmingham, B11 9DQ, United Kingdom</span>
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
            <Link to="/privacy-policy">
              <LinkArrow />
              <span>Privacy Policy</span>
            </Link>
            <Link to="/terms-of-service">
              <LinkArrow />
              <span>Terms of Service</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}