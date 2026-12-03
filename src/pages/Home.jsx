import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const highlights = [
  {
    number: '01',
    title: 'Clear Modern English',
    description:
      'Carefully rendered phrasing that preserves meaning while reading naturally for both first-time and returning readers.',
  },
  {
    number: '02',
    title: 'Surah Introductions',
    description:
      'Focused context before each chapter outlining core themes, historical background, and structural flow.',
  },
  {
    number: '03',
    title: 'Visual Appendices',
    description:
      'Structured reference notes and illustrations that clarify key concepts without interrupting the main text.',
  },
]

const showcaseBooks = [
  {
    id: 'book-1',
    title: 'The Qur’ān: Clear & Accessible',
    image: 'src/assets/images/book1.webp',
    link: '/products',
    badge: 'Featured',
  },
  {
    id: 'book-2',
    title: 'Slipcase Collector’s Edition',
    image: 'src/assets/images/book5.webp',
    link: '/products',
  },
  {
    id: 'book-3',
    title: 'Surah Introductions & Themes',
    image: 'src/assets/images/book2.webp',
    link: '/products',
  },
  {
    id: 'book-4',
    title: 'Visual Appendices & Maps',
    image: 'src/assets/images/book3.webp',
    link: '/products',
  },
  {
    id: 'book-5',
    title: 'Study & Reflection Notes',
    image: 'src/assets/images/book4.4.webp',
    link: '/products',
  },
  {
    id: 'book-6',
    title: 'Gift & Library Presentation',
    image: 'src/assets/images/book6.webp',
    link: '/products',
  },
]

const featuredApps = [
  {
    id: 'app-1',
    name: 'Qur’ān Companion',
    platform: 'iOS & Android',
    description:
      'Daily reading tracker, bookmarked reflections, and audio recitation in a distraction-free interface.',
    image: 'src/assets/images/App1.webp',
    link: '/apps',
  },
  {
    id: 'app-2',
    name: 'Surah Explorer',
    platform: 'Web & Mobile',
    description:
      'Interactive chapter themes, revelation context, and quick visual index for structured study.',
    image: 'src/assets/images/App2.webp',
    link: '/apps',
  },
  {
    id: 'app-3',
    name: 'Daily Verse & Notes',
    platform: 'iOS & Android',
    description:
      'Curated verses with modern English translation and personal study notes synced across devices.',
    image: 'src/assets/images/App3.webp',
    link: '/apps',
  },
]

export default function Home() {
  const pageRef = useRef(null)
  const catalogueGridRef = useRef(null)

  const scrollCatalogueBy = (direction) => {
    const grid = catalogueGridRef.current
    if (!grid) return
    const step = Math.max(180, Math.round(grid.clientWidth * 0.7))
    grid.scrollBy({
      left: direction * step,
      behavior: 'smooth',
    })
  }

  useEffect(() => {
    const root = pageRef.current
    if (!root) return

    const targets = Array.from(root.querySelectorAll('[data-reveal]'))
    if (!targets.length) return

    const revealEl = (el) => {
      el.classList.add('is-in-view')
    }

    if (!('IntersectionObserver' in window)) {
      targets.forEach(revealEl)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealEl(entry.target)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        root: null,
        rootMargin: '0px 0px -14% 0px',
        threshold: 0.14,
      }
    )

    targets.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const renderBookArtwork = (extraClass = '', showCorners = true) => (
    <div className={`book-pedestal ${extraClass}`}>
      {showCorners && (
        <>
          <span className="pedestal-corner pedestal-tl" aria-hidden="true" />
          <span className="pedestal-corner pedestal-br" aria-hidden="true" />
        </>
      )}

      <div className="book-image-frame">
        <img
          src="src/assets/images/mainpage.webp"
          alt="The Qur'an Project English Translation slipcase edition"
          className="book-hero-img"
        />
      </div>

      <div className="book-img-shadow" />
    </div>
  )

  return (
    <div ref={pageRef} className="home-page-shell">
      {/* SECTION 1: HERO (Book on Left, Text on Right) */}
      <section className="book-hero book-hero--reversed" aria-label="Featured Edition">
        <div className="book-hero-overlay" />
        <div className="book-hero-watermark" aria-hidden="true">
          THE QUR&apos;ĀN
        </div>

        <div className="book-hero-inner book-hero-inner--book-left">
          <div className="book-hero-visual fade-up-item fade-up-2">
            <div className="book-ambient-glow" />
            <div className="book-slot-anchor">
              {renderBookArtwork()}
            </div>
          </div>

          <div className="book-hero-content">
            <div className="hero-eyebrow-row fade-up-item fade-up-1">
              <span className="hero-eyebrow-line" aria-hidden="true" />
              <p className="hero-eyebrow">
                English Translation &bull; Surah Introductions &amp; Appendices
              </p>
            </div>

            <h1 className="hero-heading fade-up-item fade-up-2">
              The Qur&apos;ān
              <span>Clear &amp; Accessible</span>
            </h1>

            <p className="hero-description fade-up-item fade-up-3">
              Presented in a collector&apos;s slipcase edition with clear modern
              English translation, comprehensive Surah introductions, visual
              appendices, and thoughtful notes for reflection.
            </p>

            <div className="hero-actions fade-up-item fade-up-4">
              <Link to="/products" className="hero-primary-btn">
                Explore Editions
              </Link>
              <Link to="/about" className="hero-secondary-link">
                Read Introductions
              </Link>
              <a href="#inside-edition" className="hero-secondary-link">
                Scroll to Edition &darr;
              </a>
            </div>

            <div className="hero-meta-strip fade-up-item fade-up-4">
              <div className="hero-meta-item">
                <strong>Slipcase</strong>
                <span>Hardcover Edition</span>
              </div>
              <span className="hero-meta-dot" aria-hidden="true">/</span>
              <div className="hero-meta-item">
                <strong>Surah Guides</strong>
                <span>Context &amp; Themes</span>
              </div>
              <span className="hero-meta-dot" aria-hidden="true">/</span>
              <div className="hero-meta-item">
                <strong>Appendices</strong>
                <span>Reference Notes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/***************** SLIDER SECTION *****************************/}
      {/* CONTINUOUS LOOPING BROWN SLIDER WITH STAR ICONS */}
      <section
        id="edition-highlights-slider"
        aria-label="Edition Highlights Slider"
        className="edition-ribbon-section"
      >
        <div className="edition-ribbon-inner reveal-item reveal-from-up" data-reveal>
          <div className="edition-ribbon-marquee">
            <div className="edition-ribbon-track">
              {/* SET 1 */}
              <div className="edition-ribbon-slide">
                <span className="edition-ribbon-text">Collector&apos;s Hardcover Slipcase</span>
                <span className="edition-ribbon-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.83 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
                  </svg>
                </span>
              </div>

              <div className="edition-ribbon-slide">
                <span className="edition-ribbon-text">Clear Modern English Translation</span>
                <span className="edition-ribbon-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.83 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
                  </svg>
                </span>
              </div>

              <div className="edition-ribbon-slide">
                <span className="edition-ribbon-text">Surah Context &amp; Thematic Guides</span>
                <span className="edition-ribbon-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.83 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
                  </svg>
                </span>
              </div>

              <div className="edition-ribbon-slide">
                <span className="edition-ribbon-text">Visual Appendices &amp; Study Notes</span>
                <span className="edition-ribbon-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.83 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
                  </svg>
                </span>
              </div>

              <div className="edition-ribbon-slide">
                <span className="edition-ribbon-text">Print, Mobile App, PDF &amp; Kindle</span>
                <span className="edition-ribbon-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.83 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
                  </svg>
                </span>
              </div>

              {/* DUPLICATE SET FOR SEAMLESS INFINITE LOOP */}
              <div className="edition-ribbon-slide" aria-hidden="true">
                <span className="edition-ribbon-text">Collector&apos;s Hardcover Slipcase</span>
                <span className="edition-ribbon-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.83 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
                  </svg>
                </span>
              </div>

              <div className="edition-ribbon-slide" aria-hidden="true">
                <span className="edition-ribbon-text">Clear Modern English Translation</span>
                <span className="edition-ribbon-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.83 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
                  </svg>
                </span>
              </div>

              <div className="edition-ribbon-slide" aria-hidden="true">
                <span className="edition-ribbon-text">Surah Context &amp; Thematic Guides</span>
                <span className="edition-ribbon-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.83 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
                  </svg>
                </span>
              </div>

              <div className="edition-ribbon-slide" aria-hidden="true">
                <span className="edition-ribbon-text">Visual Appendices &amp; Study Notes</span>
                <span className="edition-ribbon-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.83 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
                  </svg>
                </span>
              </div>

              <div className="edition-ribbon-slide" aria-hidden="true">
                <span className="edition-ribbon-text">Print, Mobile App, PDF &amp; Kindle</span>
                <span className="edition-ribbon-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.83 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INSIDE THE EDITION WITH STATIC RIGHT-SIDE BOOK IMAGE */}
      <section
        id="inside-edition"
        aria-label="Inside the Edition"
        className="fold-section"
      >
        <div className="fold-section-inner">
          <div className="fold-connector" aria-hidden="true">
            <span className="fold-connector-line" />
            <span className="fold-connector-tag">Inside the Edition</span>
            <span className="fold-connector-line" />
          </div>

          <div className="fold-sheet">
            <div className="fold-split-layout">
              <div className="fold-left-column">
                <div
                  className="fold-header reveal-item reveal-from-left"
                  data-reveal
                >
                  <p className="fold-eyebrow">Structured for Calm Study</p>
                  <h2 className="fold-title">
                    Thoughtful Architecture
                    <span>From Cover to Appendix</span>
                  </h2>
                </div>

                <div className="fold-grid">
                  {highlights.map((item, idx) => (
                    <article
                      key={item.number}
                      className="fold-card reveal-item reveal-from-up"
                      style={{ '--reveal-delay': `${idx * 110}ms` }}
                      data-reveal
                    >
                      <span className="fold-card-num">{item.number}</span>
                      <div className="fold-card-body">
                        <h3 className="fold-card-title">{item.title}</h3>
                        <p className="fold-card-desc">{item.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <aside
                className="fold-right-box reveal-item reveal-from-right"
                style={{ '--reveal-delay': '140ms' }}
                data-reveal
                aria-label="Slipcase Edition Showcase"
              >
                <div className="dock-box-inner">
                  <span className="dock-box-badge">Collector&apos;s Slipcase</span>

                  <div className="dock-book-target">
                    {renderBookArtwork('book-pedestal--docked', false)}
                  </div>

                  <p className="dock-box-caption">
                    Hardcover translation with Surah introductions &amp; visual appendices
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: BOOK CATALOGUE SHOWCASE */}
      <section
        id="featured-books"
        aria-label="Featured Books"
        className="catalogue-section"
      >
        <div className="catalogue-inner">
          <div
            className="catalogue-header-row reveal-item reveal-from-left"
            data-reveal
          >
            <div className="catalogue-heading-block">
              <p className="catalogue-eyebrow">Publications &amp; Editions</p>
              <h2 className="catalogue-heading">
                Featured Books <span aria-hidden="true">&rsaquo;</span>
              </h2>
            </div>

            <Link to="/products" className="catalogue-all-link">
              View All Editions &rarr;
            </Link>
          </div>

          <div ref={catalogueGridRef} className="catalogue-grid">
            {showcaseBooks.map((book, idx) => (
              <Link
                key={book.id}
                to={book.link}
                className="catalogue-card reveal-item reveal-card-up"
                style={{ '--reveal-delay': `${idx * 75}ms` }}
                data-reveal
              >
                <div className="catalogue-box">
                  {book.badge && (
                    <span className="catalogue-badge">{book.badge}</span>
                  )}

                  <img
                    src={book.image}
                    alt={book.title}
                    className="catalogue-book-img"
                  />
                </div>

                <p className="catalogue-book-title">{book.title}</p>
              </Link>
            ))}
          </div>

          <div className="catalogue-mobile-arrows" aria-label="Scroll books horizontally">
            <button
              type="button"
              className="catalogue-arrow-btn"
              onClick={() => scrollCatalogueBy(-1)}
              aria-label="Scroll books left"
            >
              &larr;
            </button>
            <button
              type="button"
              className="catalogue-arrow-btn"
              onClick={() => scrollCatalogueBy(1)}
              aria-label="Scroll books right"
            >
              &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED APPS PREVIEW */}
      <section
        id="featured-apps"
        aria-label="Featured Apps"
        className="apps-preview-section"
      >
        <div className="apps-preview-inner">
          <div
            className="apps-header-row reveal-item reveal-from-left"
            data-reveal
          >
            <div className="apps-heading-block">
              <p className="apps-eyebrow">Digital Companions</p>
              <h2 className="apps-heading">
                Mobile &amp; Web Apps <span aria-hidden="true">&rsaquo;</span>
              </h2>
            </div>

            <Link to="/apps" className="apps-all-link">
              Explore All Apps &rarr;
            </Link>
          </div>

          <div className="apps-preview-grid">
            {featuredApps.map((app, idx) => (
              <Link
                key={app.id}
                to={app.link}
                className="app-preview-card reveal-item reveal-card-up"
                style={{ '--reveal-delay': `${idx * 100}ms` }}
                data-reveal
              >
                <div className="app-preview-visual">
                  <img
                    src={app.image}
                    alt={app.name}
                    className="app-preview-img"
                  />
                </div>

                <div className="app-preview-body">
                  <span className="app-preview-platform">{app.platform}</span>
                  <h3 className="app-preview-title">{app.name}</h3>
                  <p className="app-preview-desc">{app.description}</p>
                  <span className="app-preview-cta">View App &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: DIGITAL EDITIONS (PDF & KINDLE) */}
      <section
        id="digital-editions"
        aria-label="Digital Editions — PDF and Kindle"
        className="digital-formats-section"
      >
        <div className="digital-formats-inner">
          <div
            className="digital-formats-header reveal-item reveal-from-left"
            data-reveal
          >
            <div className="digital-heading-block">
              <p className="digital-eyebrow">Read Anywhere</p>
              <h2 className="digital-heading">
                PDF &amp; Kindle Editions <span aria-hidden="true">&rsaquo;</span>
              </h2>
            </div>

            <Link to="/products" className="digital-all-link">
              Browse All Formats &rarr;
            </Link>
          </div>

          <div className="digital-formats-grid">
            {/* CARD 1: PDF EDITION */}
            <article
              className="digital-format-card reveal-item reveal-card-up"
              style={{ '--reveal-delay': '0ms' }}
              data-reveal
            >
              <div className="digital-format-card-head">
                <div className="digital-icon-wrap">
                  <img
                    src="src/assets/images/pdficon.webp"
                    alt="PDF Edition icon"
                    className="digital-format-icon-img"
                  />
                </div>

                <div className="digital-format-meta">
                  <span className="digital-format-tag">Instant Download</span>
                  <h3 className="digital-format-title">PDF Edition</h3>
                </div>
              </div>

              <p className="digital-format-desc">
                Cleanly typeset digital edition with searchable text, clickable
                Surah index, and full visual appendices for desktop, tablet, and
                offline study.
              </p>

              <div className="digital-format-specs">
                <span>Searchable Text</span>
                <span className="digital-spec-dot" aria-hidden="true">&bull;</span>
                <span>Clickable Index</span>
                <span className="digital-spec-dot" aria-hidden="true">&bull;</span>
                <span>Offline Access</span>
              </div>

              <div className="digital-format-footer">
                <Link to="/products" className="digital-format-btn">
                  Get PDF Edition <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </article>

            {/* CARD 2: KINDLE EDITION */}
            <article
              className="digital-format-card reveal-item reveal-card-up"
              style={{ '--reveal-delay': '120ms' }}
              data-reveal
            >
              <div className="digital-format-card-head">
                <div className="digital-icon-wrap">
                  <img
                    src="src/assets/images/kindleicon.webp"
                    alt="Kindle Edition icon"
                    className="digital-format-icon-img"
                  />
                </div>

                <div className="digital-format-meta">
                  <span className="digital-format-tag">E-Reader Ready</span>
                  <h3 className="digital-format-title">Kindle Edition</h3>
                </div>
              </div>

              <p className="digital-format-desc">
                Reflowable layout optimized for Kindle devices and apps,
                supporting adjustable typography, bookmarks, highlights, and
                seamless chapter navigation.
              </p>

              <div className="digital-format-specs">
                <span>Adjustable Font</span>
                <span className="digital-spec-dot" aria-hidden="true">&bull;</span>
                <span>Notes &amp; Highlights</span>
                <span className="digital-spec-dot" aria-hidden="true">&bull;</span>
                <span>Kindle Sync</span>
              </div>

              <div className="digital-format-footer">
                <Link to="/products" className="digital-format-btn">
                  View on Kindle <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 6: FULL-WIDTH CLOSING BANNER (LEFT TEXT & CTA, RIGHT IMAGE) */}
      <section
        id="edition-updates"
        aria-label="Edition Updates and Inquiries"
        className="closing-full-section"
      >
        <div className="closing-full-bg" aria-hidden="true">
          <img
            src="src/assets/images/homebgimage.webp"
            alt=""
            className="closing-full-bg-img"
          />
          <div className="closing-full-overlay" />
        </div>

        <div className="closing-full-inner">
          <div
            className="closing-full-left reveal-item reveal-from-left"
            data-reveal
          >
            <p className="closing-full-eyebrow">Stay Informed &amp; Connect</p>
            <h2 className="closing-full-heading">
              New Releases &amp; Direct Inquiries <span aria-hidden="true">&rsaquo;</span>
            </h2>
            <p className="closing-full-desc">
              Get updates on upcoming print editions, companion mobile apps, and
              PDF &amp; Kindle releases—or reach out directly for gift sets, study
              circles, and institutional orders.
            </p>

            <div className="closing-full-actions">
              <Link to="/contact" className="closing-full-btn">
                Get in Touch <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link to="/apps" className="closing-full-link">
                Explore All Apps
              </Link>
            </div>
          </div>

          <div
            className="closing-full-right reveal-item reveal-from-right"
            style={{ '--reveal-delay': '140ms' }}
            data-reveal
          >
            <img
              src="src/assets/images/lastsection.webp"
              alt="Featured edition and digital companion showcase"
              className="closing-full-side-img"
            />
          </div>
        </div>
      </section>
    </div>
  )
}