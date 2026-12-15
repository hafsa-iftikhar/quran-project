import { useState, useEffect } from 'react'
import './Header.css'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Apps', href: '/apps' },
  { label: 'Wholesale', href: '/wholesale' },
  {
    label: 'GitHub',
    href: 'https://github.com',
    external: true,
  },
  { label: 'Contact', href: '/contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('Home')

  // Prevent background scrolling when mobile sidebar is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : 'unset'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [menuOpen])

  // Close mobile sidebar when Escape is pressed
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleNavClick = (label, isExternal = false) => {
    if (!isExternal) {
      setActiveLink(label)
    }
    setMenuOpen(false)
  }

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          {/* Brand Logo */}
          <a
            href="/"
            className="header-brand"
            onClick={() => handleNavClick('Home')}
          >
            <span className="header-emblem" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect
                  x="5"
                  y="5"
                  width="14"
                  height="14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>
            </span>
            <span className="header-brand-text">
              The Qur&apos;an <span>Project</span>
            </span>
          </a>

          {/* Page Navigation */}
          <nav className="header-nav" aria-label="Main Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                className={`header-link ${activeLink === item.label ? 'active' : ''}`}
                onClick={() => handleNavClick(item.label, item.external)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Primary Action Button */}
          <div className="header-cta">
            <a
              href="/pdfs"
              className="header-btn"
              onClick={() => handleNavClick('Products')}
            >
              Explore All PDFs
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className={`header-hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Backdrop Overlay */}
      <div
        className={`drawer-backdrop ${menuOpen ? 'show' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Responsive Mobile Sidebar */}
      <aside
        id="mobile-drawer"
        className={`mobile-drawer ${menuOpen ? 'open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="drawer-top">
          <span className="header-brand-text">
            The Qur&apos;an <span>Project</span>
          </span>
          <button
            type="button"
            className="drawer-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <nav className="drawer-links" aria-label="Mobile Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              className={`drawer-link ${activeLink === item.label ? 'active' : ''}`}
              onClick={() => handleNavClick(item.label, item.external)}
            >
              <span>{item.label}</span>
              <span aria-hidden="true">→</span>
            </a>
          ))}
        </nav>

        <div className="drawer-bottom">
          <p className="drawer-note">
            Authentic Qur&apos;ans, books, guides, and educational resources.
          </p>
          <a
            href="/products#pdfs"
            className="header-btn drawer-btn"
            onClick={() => handleNavClick('Products')}
          >
            Explore All PDFs
          </a>
        </div>
      </aside>
    </>
  )
}