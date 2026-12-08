import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { client, urlFor } from '../sanityClient'
import './Home.css'

import mainpageImg from '../assets/images/mainpage.webp'
import mainpage2Img from '../assets/images/mainpage2.webp'
import showcasePreviewImg from '../assets/images/lastsection.webp'
import book1Img from '../assets/images/book1.webp'
import book2Img from '../assets/images/book2.webp'
import book3Img from '../assets/images/book3.webp'
import book4Img from '../assets/images/book4.4.webp'
import book5Img from '../assets/images/book5.webp'
import book6Img from '../assets/images/book6.webp'
import app1Img from '../assets/images/App1.webp'
import app2Img from '../assets/images/App2.webp'
import app3Img from '../assets/images/App3.webp'
import pdfIconImg from '../assets/images/pdficon.webp'
import kindleIconImg from '../assets/images/kindleicon.webp'
import homeBgImg from '../assets/images/homebgimage.webp'
import lastSectionImg from '../assets/images/lastsection.webp'

const resolveImage = (sanityImg, fallbackImg, width = 1000) => {
  if (sanityImg?.asset) {
    return urlFor(sanityImg).width(width).url()
  }
  return fallbackImg
}

//////////////// SECTION 2 FALLBACK
const defaultHighlights = [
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

/////////////////////// SECTION 3 FALLBACK
const defaultPortfolioPillars = [
  {
    id: 'pillar-1',
    title: 'Complete Book Catalogue Showcase',
    description:
      'Every edition, slipcase, study volume, and companion format presented cleanly in one portfolio—highlighting cover craft, typography, page layout, and reading flow.',
    callout: 'Hardcovers • Slipcases • Study & Companion Editions',
  },
  {
    id: 'pillar-2',
    title: 'Islamic Books in Multiple Languages',
    description:
      'Showcasing Qur’ānic translations, Surah guides, and Islamic publications prepared across different languages so readers worldwide can explore titles in their own script and voice.',
    callout: 'English • Arabic • Multilingual Editions & Translations',
  },
  {
    id: 'pillar-3',
    title: 'Editorial & Digital Presentation',
    description:
      'Built to bring print editions, visual appendices, digital formats, and curated book collections together with clear structure, responsive layouts, and thoughtful visual polish.',
    callout: 'Print Editions • Visual Guides • Web & Digital Formats',
  },
]

/////////////////////// SECTION 4 FALLBACK
const defaultShowcaseBooks = [
  {
    id: 'book-1',
    title: 'The Qur’ān: Clear & Accessible',
    image: book1Img,
    link: '/products',
    badge: 'Featured',
  },
  {
    id: 'book-2',
    title: 'Slipcase Collector’s Edition',
    image: book5Img,
    link: '/products',
  },
  {
    id: 'book-3',
    title: 'Surah Introductions & Themes',
    image: book2Img,
    link: '/products',
  },
  {
    id: 'book-4',
    title: 'Visual Appendices & Maps',
    image: book3Img,
    link: '/products',
  },
  {
    id: 'book-5',
    title: 'Study & Reflection Notes',
    image: book4Img,
    link: '/products',
  },
  {
    id: 'book-6',
    title: 'Gift & Library Presentation',
    image: book6Img,
    link: '/products',
  },
]

////////////////////////////// SECTION 5 FALLBACK
const defaultFeaturedApps = [
  {
    id: 'app-1',
    name: 'Qur’ān Companion',
    platform: 'iOS & Android',
    description:
      'Daily reading tracker, bookmarked reflections, and audio recitation in a distraction-free interface.',
    image: app1Img,
    link: '/apps',
  },
  {
    id: 'app-2',
    name: 'Surah Explorer',
    platform: 'Web & Mobile',
    description:
      'Interactive chapter themes, revelation context, and quick visual index for structured study.',
    image: app2Img,
    link: '/apps',
  },
  {
    id: 'app-3',
    name: 'Daily Verse & Notes',
    platform: 'iOS & Android',
    description:
      'Curated verses with modern English translation and personal study notes synced across devices.',
    image: app3Img,
    link: '/apps',
  },
]

///////////////////////// SLIDER FALLBACK
const defaultRibbonItems = [
  "Collector's Hardcover Slipcase",
  'Clear Modern English Translation',
  'Surah Context & Thematic Guides',
  'Visual Appendices & Study Notes',
  'Print, Mobile App, PDF & Kindle',
]

//////////////////////// COUNTER FALLBACK
const defaultCounterStats = [
  {
    id: 'stat-1',
    target: 18,
    suffix: '+',
    label: 'Books & Editions',
    detail: 'Hardcovers, slipcases, study volumes & digital formats',
  },
  {
    id: 'stat-2',
    target: 12,
    suffix: '+',
    label: 'Languages Featured',
    detail: 'Multilingual Islamic editions & translations',
  },
  {
    id: 'stat-3',
    target: 114,
    suffix: '',
    label: 'Surahs Covered',
    detail: 'Structured introductions, themes & study notes',
  },
  {
    id: 'stat-4',
    target: 4,
    suffix: '',
    label: 'Reading Formats',
    detail: 'Print, mobile apps, PDF & Kindle editions',
  },
]

const defaultDigitalFormats = [
  {
    id: 'digital-1',
    title: 'PDF Edition',
    tag: 'Instant Download',
    description:
      'Cleanly typeset digital edition with searchable text, clickable Surah index, and full visual appendices for desktop, tablet, and offline study.',
    specifications: ['Searchable Text', 'Clickable Index', 'Offline Access'],
    icon: pdfIconImg,
    buttonLabel: 'Get PDF Edition',
    link: '/products',
  },
  {
    id: 'digital-2',
    title: 'Kindle Edition',
    tag: 'E-Reader Ready',
    description:
      'Reflowable layout optimized for Kindle devices and apps, supporting adjustable typography, bookmarks, highlights, and seamless chapter navigation.',
    specifications: ['Adjustable Font', 'Notes & Highlights', 'Kindle Sync'],
    icon: kindleIconImg,
    buttonLabel: 'View on Kindle',
    link: '/products',
  },
]

export default function Home() {
  const pageRef = useRef(null)
  const catalogueGridRef = useRef(null)
  const counterRefs = useRef([])
  const [cms, setCms] = useState(null)

  useEffect(() => {
    let active = true

    client
      .fetch(`*[_type == "homepage"][0]`)
      .then((data) => {
        if (active && data) {
          setCms(data)
        }
      })
      .catch((err) => console.error('Sanity Homepage fetch error:', err))

    return () => {
      active = false
    }
  }, [])

  const ribbonItems =
    cms?.ribbonItems?.length ? cms.ribbonItems : defaultRibbonItems

  const highlights =
    cms?.highlights?.length
      ? cms.highlights.map((item, idx) => ({
          number: item.number || defaultHighlights[idx]?.number || String(idx + 1).padStart(2, '0'),
          title: item.title || defaultHighlights[idx]?.title || '',
          description: item.description || defaultHighlights[idx]?.description || '',
        }))
      : defaultHighlights

  const portfolioPillars =
    cms?.portfolioPillars?.length
      ? cms.portfolioPillars.map((item, idx) => ({
          id: item._key || `pillar-${idx + 1}`,
          title: item.title || defaultPortfolioPillars[idx]?.title || '',
          description: item.description || defaultPortfolioPillars[idx]?.description || '',
          callout: item.callout || defaultPortfolioPillars[idx]?.callout || '',
        }))
      : defaultPortfolioPillars

  const showcaseBooks =
    cms?.showcaseBooks?.length
      ? cms.showcaseBooks.map((book, idx) => ({
          id: book._key || `book-${idx + 1}`,
          title: book.title || defaultShowcaseBooks[idx]?.title || '',
          image: resolveImage(
            book.image,
            defaultShowcaseBooks[idx]?.image || book1Img,
            700
          ),
          link: '/products',
          badge: book.badge || '',
        }))
      : defaultShowcaseBooks

  const featuredApps =
    cms?.featuredApps?.length
      ? cms.featuredApps.map((app, idx) => ({
          id: app._key || `app-${idx + 1}`,
          name: app.name || defaultFeaturedApps[idx]?.name || '',
          platform: app.platform || defaultFeaturedApps[idx]?.platform || '',
          description: app.description || defaultFeaturedApps[idx]?.description || '',
          image: resolveImage(
            app.image,
            defaultFeaturedApps[idx]?.image || app1Img,
            700
          ),
          link: '/apps',
        }))
      : defaultFeaturedApps

  const digitalFormats =
    cms?.digitalFormats?.length
      ? cms.digitalFormats.map((fmt, idx) => ({
          id: fmt._key || `digital-${idx + 1}`,
          title: fmt.title || defaultDigitalFormats[idx]?.title || '',
          tag: fmt.tag || defaultDigitalFormats[idx]?.tag || '',
          description: fmt.description || defaultDigitalFormats[idx]?.description || '',
          specifications: fmt.specifications?.length
            ? fmt.specifications
            : defaultDigitalFormats[idx]?.specifications || [],
          icon: resolveImage(
            fmt.icon,
            defaultDigitalFormats[idx]?.icon || pdfIconImg,
            300
          ),
          buttonLabel:
            fmt.buttonLabel || defaultDigitalFormats[idx]?.buttonLabel || 'Explore',
          link: '/products',
        }))
      : defaultDigitalFormats

  const counterStats =
    cms?.counterStats?.length
      ? cms.counterStats.map((stat, idx) => ({
          id: stat._key || `stat-${idx + 1}`,
          target: Number(stat.target ?? defaultCounterStats[idx]?.target ?? 0),
          suffix: stat.suffix ?? defaultCounterStats[idx]?.suffix ?? '',
          label: stat.label || defaultCounterStats[idx]?.label || '',
          detail: stat.detail || defaultCounterStats[idx]?.detail || '',
        }))
      : defaultCounterStats

  const heroMetaItems =
    cms?.heroMeta?.length
      ? cms.heroMeta.map((item, idx) => ({
          id: item._key || `meta-${idx + 1}`,
          title: item.title || '',
          detail: item.detail || '',
        }))
      : [
          { id: 'meta-1', title: 'Slipcase', detail: 'Hardcover Edition' },
          { id: 'meta-2', title: 'Surah Guides', detail: 'Context & Themes' },
          { id: 'meta-3', title: 'Appendices', detail: 'Reference Notes' },
        ]

  const heroButtonLabels = cms?.heroButtons?.map((b) => b.label).filter(Boolean) || []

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
  }, [cms])

  //////////////// counter
  useEffect(() => {
    const sectionEl = pageRef.current?.querySelector('#edition-counters')
    if (!sectionEl) return

    let hasAnimated = false
    let rafId = null

    const animateNumbers = () => {
      if (hasAnimated) return
      hasAnimated = true

      const duration = 1300
      const startTime = performance.now()

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)

        counterStats.forEach((stat, index) => {
          const el = counterRefs.current[index]
          if (!el) return
          const value = Math.round(eased * stat.target)
          el.textContent = `${value}${stat.suffix}`
        })

        if (progress < 1) {
          rafId = requestAnimationFrame(step)
        } else {
          counterStats.forEach((stat, index) => {
            const el = counterRefs.current[index]
            if (el) el.textContent = `${stat.target}${stat.suffix}`
          })
        }
      }

      rafId = requestAnimationFrame(step)
    }

    if (!('IntersectionObserver' in window)) {
      animateNumbers()
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateNumbers()
            observer.disconnect()
          }
        })
      },
      {
        root: null,
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.1,
      }
    )

    observer.observe(sectionEl)

    return () => {
      observer.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [counterStats])

  const heroImageUrl = resolveImage(cms?.heroBookImage, mainpageImg, 1000)
  const insideEditionImageUrl = resolveImage(
    cms?.insideBookImage,
    mainpage2Img,
    1000
  )
  const portfolioPreviewUrl = resolveImage(
    cms?.portfolioImage,
    showcasePreviewImg,
    1000
  )
  const closingBgUrl = resolveImage(
    cms?.closingBackground,
    homeBgImg,
    1600
  )
  const closingSideUrl = resolveImage(cms?.closingImage, lastSectionImg, 1000)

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
          src={heroImageUrl}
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
                {cms?.heroEyebrow ||
                  'English Translation • Surah Introductions & Appendices'}
              </p>
            </div>

            <h1 className="hero-heading fade-up-item fade-up-2">
              {cms?.heroTitle || "The Qur'ān"}
              <span>{cms?.heroSubtitle || 'Clear & Accessible'}</span>
            </h1>

            <p className="hero-description fade-up-item fade-up-3">
              {cms?.heroDescription ||
                "Presented in a collector's slipcase edition with clear modern English translation, comprehensive Surah introductions, visual appendices, and thoughtful notes for reflection."}
            </p>

            <div className="hero-actions fade-up-item fade-up-4">
              <Link to="/products" className="hero-primary-btn">
                {heroButtonLabels[0] || 'Explore Editions'}
              </Link>
              <Link to="/about" className="hero-secondary-link">
                {heroButtonLabels[1] || 'Read Introductions'}
              </Link>
              <a href="#inside-edition" className="hero-secondary-link">
                {heroButtonLabels[2] || 'Scroll to Edition ↓'}
              </a>
            </div>

            <div className="hero-meta-strip fade-up-item fade-up-4">
              {heroMetaItems.map((meta, index) => (
                <FragmentMeta key={meta.id} meta={meta} showDot={index < heroMetaItems.length - 1} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTINUOUS LOOPING BROWN SLIDER WITH STAR ICONS */}
      <section
        id="edition-highlights-slider"
        aria-label="Edition Highlights Slider"
        className="edition-ribbon-section"
      >
        <div className="edition-ribbon-inner reveal-item reveal-from-up" data-reveal>
          <div className="edition-ribbon-marquee">
            <div className="edition-ribbon-track">
              {ribbonItems.map((text, idx) => (
                <div key={`ribbon-1-${idx}`} className="edition-ribbon-slide">
                  <span className="edition-ribbon-text">{text}</span>
                  <span className="edition-ribbon-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.83 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
                    </svg>
                  </span>
                </div>
              ))}

              {/* DUPLICATE SET FOR SEAMLESS INFINITE LOOP */}
              {ribbonItems.map((text, idx) => (
                <div
                  key={`ribbon-2-${idx}`}
                  className="edition-ribbon-slide"
                  aria-hidden="true"
                >
                  <span className="edition-ribbon-text">{text}</span>
                  <span className="edition-ribbon-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.83 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
                    </svg>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INSIDE THE EDITION */}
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
                  <p className="fold-eyebrow">
                    {cms?.insideEyebrow || 'Structured for Calm Study'}
                  </p>
                  <h2 className="fold-title">
                    {cms?.insideTitle || 'Thoughtful Architecture'}
                    <span>{cms?.insideSubtitle || 'From Cover to Appendix'}</span>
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
                  <span className="dock-box-badge">
                    {cms?.insideBadge || "Collector's Slipcase"}
                  </span>

                  <div className="dock-book-target">
                    <div className="book-pedestal book-pedestal--docked">
                      <div className="book-image-frame">
                        <img
                          src={insideEditionImageUrl}
                          alt="Slipcase Collector's Edition"
                          className="book-hero-img"
                        />
                      </div>
                      <div className="book-img-shadow" />
                    </div>
                  </div>

                  <p className="dock-box-caption">
                    {cms?.insideCaption ||
                      'Hardcover translation with Surah introductions & visual appendices'}
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/**************** SECTION 3: BOOKS PORTFOLIO ******************/}
      <section
        id="why-work-with-me"
        aria-label="Books and Multilingual Islamic Editions Portfolio"
        className="pf-showcase-section"
      >
        <div className="pf-showcase-inner">
          <div className="pf-showcase-left reveal-item reveal-from-left" data-reveal>
            <span className="pf-pill-badge">
              {cms?.portfolioBadge || 'Books & Editions Portfolio'}
            </span>

            <h2 className="pf-showcase-heading">
              {cms?.portfolioTitle || 'Every Book & Edition'}
              <span>Islamic Titles in Many Languages</span>
            </h2>

            <p className="pf-showcase-subtitle">
              {cms?.portfolioSubtitle ||
                'Explore the full collection of books, slipcase editions, and multilingual Islamic publications—crafted for clear reading, visual depth, and global accessibility.'}
            </p>

            <div className="pf-showcase-media-card">
              <img
                src={portfolioPreviewUrl}
                alt="Portfolio showcase of books and Islamic publications in different languages"
                className="pf-showcase-img"
              />
            </div>
          </div>

          <div className="pf-showcase-right">
            {portfolioPillars.map((item, idx) => (
              <article
                key={item.id}
                className="pf-feature-card reveal-item reveal-from-right"
                style={{ '--reveal-delay': `${idx * 110}ms` }}
                data-reveal
              >
                <div className="pf-feature-card-top">
                  <span className="pf-feature-icon" aria-hidden="true">
                    {idx === 0 && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                      </svg>
                    )}
                    {idx === 1 && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M3.6 9h16.8M3.6 15h16.8" />
                        <path d="M12 3a14.5 14.5 0 0 1 0 18 14.5 14.5 0 0 1 0-18z" />
                      </svg>
                    )}
                    {idx === 2 && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                        <path d="M12 3L2 8l10 5 10-5-10-5z" />
                        <path d="M2 12l10 5 10-5" />
                        <path d="M2 16l10 5 10-5" />
                      </svg>
                    )}
                  </span>
                  <h3 className="pf-feature-title">{item.title}</h3>
                </div>

                <p className="pf-feature-desc">{item.description}</p>

                <p className="pf-feature-callout">
                  <span className="pf-feature-dot" aria-hidden="true">&bull;</span>
                  <span>{item.callout}</span>
                </p>
              </article>
            ))}

            <div className="pf-showcase-cta-row">
              <Link to="/projects" className="hero-primary-btn">
                View All Books &amp; Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/**************** SECTION 4: BOOK CATALOGUE SHOWCASE ******************/}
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
              <p className="catalogue-eyebrow">
                {cms?.booksEyebrow || 'Publications & Editions'}
              </p>
              <h2 className="catalogue-heading">
                {cms?.booksTitle || 'Featured Books'}{' '}
                <span aria-hidden="true">&rsaquo;</span>
              </h2>
            </div>

            <Link to="/products" className="catalogue-all-link">
              {cms?.booksLinkLabel || 'View All Editions'} &rarr;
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

      {/******************* SECTION 5: FEATURED APPS PREVIEW ******************/}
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
              <p className="apps-eyebrow">
                {cms?.appsEyebrow || 'Digital Companions'}
              </p>
              <h2 className="apps-heading">
                {cms?.appsTitle || 'Mobile & Web Apps'}{' '}
                <span aria-hidden="true">&rsaquo;</span>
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

      {/***************** SECTION 6: DIGITAL EDITIONS (PDF & KINDLE) *********************/}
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
              <p className="digital-eyebrow">
                {cms?.digitalEyebrow || 'Read Anywhere'}
              </p>
              <h2 className="digital-heading">
                {cms?.digitalTitle || 'PDF & Kindle Editions'}{' '}
                <span aria-hidden="true">&rsaquo;</span>
              </h2>
            </div>

            <Link to="/products" className="digital-all-link">
              Browse All Formats &rarr;
            </Link>
          </div>

          <div className="digital-formats-grid">
            {digitalFormats.map((fmt, idx) => (
              <article
                key={fmt.id}
                className="digital-format-card reveal-item reveal-card-up"
                style={{ '--reveal-delay': `${idx * 120}ms` }}
                data-reveal
              >
                <div className="digital-format-card-head">
                  <div className="digital-icon-wrap">
                    <img
                      src={fmt.icon}
                      alt={`${fmt.title} icon`}
                      className="digital-format-icon-img"
                    />
                  </div>

                  <div className="digital-format-meta">
                    <span className="digital-format-tag">{fmt.tag}</span>
                    <h3 className="digital-format-title">{fmt.title}</h3>
                  </div>
                </div>

                <p className="digital-format-desc">{fmt.description}</p>

                <div className="digital-format-specs">
                  {fmt.specifications.map((spec, specIdx) => (
                    <span key={`${fmt.id}-spec-${specIdx}`}>
                      {specIdx > 0 && (
                        <span className="digital-spec-dot" aria-hidden="true">
                          &bull;{' '}
                        </span>
                      )}
                      {spec}
                    </span>
                  ))}
                </div>

                <div className="digital-format-footer">
                  <Link to={fmt.link} className="digital-format-btn">
                    {fmt.buttonLabel} <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/********************* COUNTER *************************************/}
      <section
        id="edition-counters"
        aria-label="Portfolio and Edition Milestones"
        className="pf-counter-section"
      >
        <div className="pf-counter-inner">
          <div className="pf-counter-grid">
            {counterStats.map((stat, idx) => (
              <div
                key={stat.id}
                className="pf-counter-card reveal-item reveal-card-up"
                style={{ '--reveal-delay': `${idx * 90}ms` }}
                data-reveal
              >
                <div
                  ref={(el) => {
                    counterRefs.current[idx] = el
                  }}
                  className="pf-counter-number"
                >
                  0{stat.suffix}
                </div>
                <span className="pf-counter-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/************ SECTION 7: FULL-WIDTH CLOSING BANNER ************/}
      <section
        id="edition-updates"
        aria-label="Edition Updates and Inquiries"
        className="closing-full-section"
      >
        <div className="closing-full-bg" aria-hidden="true">
          <img
            src={closingBgUrl}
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
            <p className="closing-full-eyebrow">
              {cms?.closingEyebrow || 'Stay Informed & Connect'}
            </p>
            <h2 className="closing-full-heading">
              {cms?.closingTitle || 'New Releases & Direct Inquiries'}{' '}
              <span aria-hidden="true">&rsaquo;</span>
            </h2>
            <p className="closing-full-desc">
              {cms?.closingDescription ||
                'Get updates on upcoming print editions, companion mobile apps, and PDF & Kindle releases—or reach out directly for gift sets, study circles, and institutional orders.'}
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
              src={closingSideUrl}
              alt="Featured edition and digital companion showcase"
              className="closing-full-side-img"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

function FragmentMeta({ meta, showDot }) {
  return (
    <>
      <div className="hero-meta-item">
        <strong>{meta.title}</strong>
        <span>{meta.detail}</span>
      </div>
      {showDot && (
        <span className="hero-meta-dot" aria-hidden="true">
          /
        </span>
      )}
    </>
  )
}