import { useEffect, useRef, useState } from 'react'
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

//////////////////////////////////// THIRD SECTION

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
    isTravelTarget: true,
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

///////////////////////////////// FOURTH SECTION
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

const MOBILE_BREAKPOINT = 900

function smoothStep(x) {
  const t = Math.min(1, Math.max(0, x))
  return t * t * (3 - 2 * t)
}

export default function Home() {
  const heroSlotRef = useRef(null)
  const dock2SlotRef = useRef(null)
  const dock3SlotRef = useRef(null)
  const section2Ref = useRef(null)
  const section3Ref = useRef(null)
  const catalogueGridRef = useRef(null)

  const [isResponsiveScreen, setIsResponsiveScreen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= MOBILE_BREAKPOINT : false
  )
  const [travelStyle, setTravelStyle] = useState(null)
  const [dockStage, setDockStage] = useState('hero')
  const [foldProgress, setFoldProgress] = useState(0)

  const smoothStateRef = useRef({
    x: null,
    y: null,
    width: null,
    tiltY: 0,
    fold: 0,
    lastTime: null,
    initialized: false,
  })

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
    let rafId = null

    const stepMotion = (now) => {
      const s = smoothStateRef.current
      const dt = s.lastTime ? Math.min(0.05, (now - s.lastTime) / 1000) : 0.016
      s.lastTime = now

      const smallScreen = window.innerWidth <= MOBILE_BREAKPOINT
      setIsResponsiveScreen((prev) => (prev !== smallScreen ? smallScreen : prev))

      if (smallScreen) {
        s.initialized = false
        s.fold = 1
        setTravelStyle(null)
        setFoldProgress(1)
        setDockStage('hero')
        rafId = requestAnimationFrame(stepMotion)
        return
      }

      const followFactor = 1 - Math.exp(-9.5 * dt)
      const foldFactor = 1 - Math.exp(-8.5 * dt)

      const heroEl = heroSlotRef.current
      const dock2El = dock2SlotRef.current
      const dock3El = dock3SlotRef.current
      const sec2El = section2Ref.current
      const sec3El = section3Ref.current

      if (!heroEl || !dock2El || !dock3El || !sec2El || !sec3El) {
        rafId = requestAnimationFrame(stepMotion)
        return
      }

      const viewportH = window.innerHeight || 800
      const sec2Rect = sec2El.getBoundingClientRect()
      const sec3Rect = sec3El.getBoundingClientRect()

      const foldStart = viewportH * 0.95
      const foldEnd = viewportH * 0.16
      const targetFold = smoothStep((foldStart - sec2Rect.top) / (foldStart - foldEnd))
      s.fold += (targetFold - s.fold) * foldFactor
      setFoldProgress(s.fold)

      const heroRect = heroEl.getBoundingClientRect()
      const dock2Rect = dock2El.getBoundingClientRect()
      const dock3Rect = dock3El.getBoundingClientRect()

      const leg1Distance = Math.max(540, heroRect.height * 1.25)
      const scrolledFromHero = Math.max(0, -heroRect.top)
      const leg1T = smoothStep(scrolledFromHero / leg1Distance)

      const leg2Start = viewportH * 0.92
      const leg2End = viewportH * 0.44
      const leg2T = smoothStep((leg2Start - dock3Rect.top) / (leg2Start - leg2End))

      const heroCenter = {
        x: heroRect.left + heroRect.width / 2,
        y: heroRect.top + heroRect.height / 2,
        w: Math.min(heroRect.width, 320),
      }

      const dock2Center = {
        x: dock2Rect.left + dock2Rect.width / 2,
        y: dock2Rect.top + dock2Rect.height / 2,
        w: Math.min(dock2Rect.width * 0.84, 240),
      }

      const dock3Center = {
        x: dock3Rect.left + dock3Rect.width / 2,
        y: dock3Rect.top + dock3Rect.height / 2,
        w: Math.max(110, dock3Rect.width * 0.84),
      }

      let desiredX = heroCenter.x
      let desiredY = heroCenter.y
      let desiredW = heroCenter.w
      let desiredTilt = 0
      let nextStage = 'hero'

      if (leg1T <= 0.012) {
        nextStage = 'hero'
        desiredX = heroCenter.x
        desiredY = heroCenter.y
        desiredW = heroCenter.w
        desiredTilt = 0
      } else if (leg2T > 0.012 && leg2T < 0.985) {
        nextStage = 'traveling'
        desiredX = dock2Center.x + (dock3Center.x - dock2Center.x) * leg2T
        desiredY = dock2Center.y + (dock3Center.y - dock2Center.y) * leg2T - Math.sin(leg2T * Math.PI) * 14
        desiredW = dock2Center.w + (dock3Center.w - dock2Center.w) * leg2T
        desiredTilt = Math.sin(leg2T * Math.PI) * 9
      } else if (leg2T >= 0.985) {
        nextStage = 'sec3'
        desiredX = dock3Center.x
        desiredY = dock3Center.y
        desiredW = dock3Center.w
        desiredTilt = 0
      } else if (leg1T < 0.985) {
        nextStage = 'traveling'
        desiredX = heroCenter.x + (dock2Center.x - heroCenter.x) * leg1T
        desiredY = heroCenter.y + (dock2Center.y - heroCenter.y) * leg1T - Math.sin(leg1T * Math.PI) * 16
        desiredW = heroCenter.w + (dock2Center.w - heroCenter.w) * leg1T
        desiredTilt = Math.sin(leg1T * Math.PI) * -9
      } else {
        nextStage = 'sec2'
        desiredX = dock2Center.x
        desiredY = dock2Center.y
        desiredW = dock2Center.w
        desiredTilt = 0
      }

      setDockStage(nextStage)

      if (nextStage === 'traveling') {
        if (!s.initialized) {
          s.x = desiredX
          s.y = desiredY
          s.width = desiredW
          s.tiltY = desiredTilt
          s.initialized = true
        } else {
          s.x += (desiredX - s.x) * followFactor
          s.y += (desiredY - s.y) * followFactor
          s.width += (desiredW - s.width) * followFactor
          s.tiltY += (desiredTilt - s.tiltY) * followFactor
        }

        setTravelStyle({
          position: 'fixed',
          left: `${s.x}px`,
          top: `${s.y}px`,
          width: `${s.width}px`,
          transform: `translate(-50%, -50%) perspective(1200px) rotateY(${s.tiltY.toFixed(2)}deg)`,
          zIndex: 40,
          pointerEvents: 'none',
        })
      } else {
        s.initialized = false
        setTravelStyle(null)
      }

      rafId = requestAnimationFrame(stepMotion)
    }

    rafId = requestAnimationFrame(stepMotion)
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  const isSettled = isResponsiveScreen || foldProgress >= 0.9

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
    <>
      {/* SECTION 1: HERO (Book on Left, Text on Right) */}
      <section className="book-hero book-hero--reversed" aria-label="Featured Edition">
        <div className="book-hero-overlay" />
        <div className="book-hero-watermark" aria-hidden="true">
          THE QUR&apos;ĀN
        </div>

        <div className="book-hero-inner book-hero-inner--book-left">
          <div className="book-hero-visual fade-up-item fade-up-2">
            <div className="book-ambient-glow" />
            <div ref={heroSlotRef} className="book-slot-anchor">
              <div
                className={`book-slot-holder ${
                  !isResponsiveScreen && dockStage !== 'hero' ? 'is-hidden-for-travel' : ''
                }`}
              >
                {renderBookArtwork()}
              </div>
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

      {/* Smooth Damped Traveling Book During Scroll (Desktop Only) */}
      {!isResponsiveScreen && travelStyle && (
        <div className="book-travel-flight" style={travelStyle} aria-hidden="true">
          <div className="book-image-frame book-image-frame--travel">
            <img
              src="src/assets/images/mainpage.webp"
              alt=""
              className="book-hero-img"
            />
          </div>
        </div>
      )}

      {/* SECTION 2: FOLD-DOWN WITH RIGHT-SIDE DOCKED BOOK BOX */}
      <section
        ref={section2Ref}
        id="inside-edition"
        aria-label="Inside the Edition"
        className={`fold-section ${isSettled ? 'is-settled' : ''}`}
        style={{ '--fold': isResponsiveScreen ? 1 : foldProgress }}
      >
        <div className="fold-section-inner">
          <div className="fold-connector" aria-hidden="true">
            <span className="fold-connector-line" />
            <span className="fold-connector-tag">Inside the Edition</span>
            <span className="fold-connector-line" />
          </div>

          <div className="fold-sheet">
            <div className="fold-crease-shadow" aria-hidden="true" />

            <div className="fold-split-layout">
              <div className="fold-left-column">
                <div className="fold-header">
                  <p className="fold-eyebrow">Structured for Calm Study</p>
                  <h2 className="fold-title">
                    Thoughtful Architecture
                    <span>From Cover to Appendix</span>
                  </h2>
                </div>

                <div className="fold-grid">
                  {highlights.map((item) => (
                    <article key={item.number} className="fold-card">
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
                className={`fold-right-box ${!isResponsiveScreen && dockStage === 'sec2' ? 'is-docked' : ''}`}
                aria-label="Slipcase Edition Showcase"
              >
                <div className="dock-box-inner">
                  <span className="dock-box-badge">Collector&apos;s Slipcase</span>

                  <div className="fold-mobile-image">
                    <img
                      src="src/assets/images/mainpage.webp"
                      alt="Collector's Slipcase Edition illustration"
                      className="fold-mobile-img"
                    />
                  </div>

                  <div ref={dock2SlotRef} className="dock-book-target">
                    {!isResponsiveScreen && dockStage === 'sec2' ? (
                      renderBookArtwork('book-pedestal--docked', false)
                    ) : (
                      !isResponsiveScreen && (
                        <div className="dock-placeholder-line" aria-hidden="true">
                          <span>Slipcase Edition</span>
                        </div>
                      )
                    )}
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
      {/* SECTION 3: BOOK CATALOGUE SHOWCASE */}
      <section
        ref={section3Ref}
        id="featured-books"
        aria-label="Featured Books"
        className="catalogue-section"
      >
        <div className="catalogue-inner">
          <div className="catalogue-header-row">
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
            {showcaseBooks.map((book) => {
              const isSecondSlot = Boolean(book.isTravelTarget)

              return (
                <Link
                  key={book.id}
                  to={book.link}
                  className={`catalogue-card ${
                    !isResponsiveScreen && isSecondSlot && dockStage === 'sec3' ? 'is-book-landed' : ''
                  }`}
                >
                  <div className="catalogue-box">
                    {book.badge && (
                      <span className="catalogue-badge">{book.badge}</span>
                    )}

                    {isSecondSlot && !isResponsiveScreen ? (
                      <div ref={dock3SlotRef} className="catalogue-slot-target">
                        {dockStage === 'sec3' ? (
                          <img
                            src={book.image}
                            alt={book.title}
                            className="catalogue-book-img"
                          />
                        ) : (
                          <span className="catalogue-slot-placeholder">
                            Featured Slot
                          </span>
                        )}
                      </div>
                    ) : (
                      <img
                        src={book.image}
                        alt={book.title}
                        className="catalogue-book-img"
                      />
                    )}
                  </div>

                  <p className="catalogue-book-title">{book.title}</p>
                </Link>
              )
            })}
          </div>

          {/* Bottom-right scroll arrows below the books on responsive screens */}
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
          <div className="apps-header-row">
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
            {featuredApps.map((app) => (
              <Link key={app.id} to={app.link} className="app-preview-card">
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
          <div className="digital-formats-header">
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
            <article className="digital-format-card">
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
            <article className="digital-format-card">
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
          <div className="closing-full-left">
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

          <div className="closing-full-right">
            <img
              src="src/assets/images/lastsection.webp"
              alt="Featured edition and digital companion showcase"
              className="closing-full-side-img"
            />
          </div>
        </div>
      </section>
    </>
  )
}