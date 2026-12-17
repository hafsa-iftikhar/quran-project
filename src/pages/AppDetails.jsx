import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import imageUrlBuilder from '@sanity/image-url'
import { client } from '../sanity/client'
import { APPS_DATA } from '../data/Appsdata'
import './AppDetails.css'
import fullfigma from '../assets/images/screen2.1.webp'
import fullfigma2 from '../assets/images/screen1.1.webp'
import fullfigma3 from '../assets/images/screen3.1.webp'

const builder = imageUrlBuilder(client)
const getSanityImg = (source, fallback) => {
  if (!source?.asset) return fallback
  try {
    return builder.image(source).url() || fallback
  } catch {
    return fallback
  }
}

const SINGLE_APP_QUERY = `*[_type == "appDetailsPage" && slug.current == $slug][0]{
  _id,
  name,
  "slug": slug.current,
  platform,
  badge,
  tagline,
  subTagline,
  heroSummary,
  description,
  howItWorks,
  pilgrimageOverview,
  companionIntro,
  companionSub,
  structuredHeading,
  structuredItems[]{
    title,
    text
  },
  pillars[]{
    title,
    text
  },
  features,
  whyThisApp{
    eyebrow,
    title,
    text,
    pills
  },
  links{
    apple,
    google,
    desktop
  },
  image,
  gallery,
  bannerImage,
  companionImage,
  showcaseImage
}`

const HIGHLIGHT_TICKER_ITEMS = [
  "A trusted Qur'an Experience now in your Pocket",
  'Trusted Translation, Context & Effortless Navigation',
  'No Barriers • No Gatekeeping',
  'iOS, Android & Desktop Ready',
]

const QPA_FEATURES = [
  {
    delay: '0s',
    title: "Clear Translation of the Qur'an",
    text: 'Accessible wording crafted for smooth reading and clear understanding.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    delay: '0.1s',
    title: 'Additional Learning – Appendices',
    text: 'Helpful background chapters and structured study guides in one place.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M8 9h8M8 13h8M8 17h5" />
      </svg>
    ),
  },
  {
    delay: '0.2s',
    title: 'Night Mode',
    text: 'Low-glare dark reading option for comfortable evening sessions.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    ),
  },
  {
    delay: '0.3s',
    title: 'Arabic & Other Languages',
    text: 'Switch smoothly between script and translated editions as needed.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path d="M3.6 9h16.8M3.6 15h16.8" />
        <path d="M12 3a14.5 14.5 0 0 0 0 18M12 3a14.5 14.5 0 0 1 0 18" />
      </svg>
    ),
  },
  {
    delay: '0.4s',
    title: 'Audio',
    text: 'Listen along with clear recitations anytime you want to hear and follow.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      </svg>
    ),
  },
  {
    delay: '0.5s',
    title: 'Note Taking',
    text: 'Save personal reflections and study notes right as you read.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),
  },
]

function mergeAppWithSanity(localApp, data) {
  if (!localApp && !data) return null
  const base = localApp || {}
  if (!data) return base

  const mainImage = getSanityImg(data.image, base.image || '')
  const sanityGallery = Array.isArray(data.gallery)
    ? data.gallery.map((img) => getSanityImg(img, '')).filter(Boolean)
    : []

  return {
    ...base,
    name: data.name || base.name,
    slug: data.slug || base.slug || '',
    platform: data.platform || base.platform,
    badge: data.badge ?? base.badge ?? '',
    tagline: data.tagline || base.tagline,
    subTagline: data.subTagline || base.subTagline,
    heroSummary: data.heroSummary || base.heroSummary,
    description: data.description || base.description,
    howItWorks: data.howItWorks || base.howItWorks,
    pilgrimageOverview: data.pilgrimageOverview || base.pilgrimageOverview,
    companionIntro: data.companionIntro || base.companionIntro,
    companionSub: data.companionSub || base.companionSub,
    structuredHeading: data.structuredHeading || base.structuredHeading,
    structuredItems:
      Array.isArray(data.structuredItems) && data.structuredItems.length > 0
        ? data.structuredItems
        : base.structuredItems || [],
    pillars:
      Array.isArray(data.pillars) && data.pillars.length > 0
        ? data.pillars
        : base.pillars || [],
    features:
      Array.isArray(data.features) && data.features.length > 0
        ? data.features
        : base.features || [],
    whyThisApp: data.whyThisApp
      ? {
          eyebrow: data.whyThisApp.eyebrow || base.whyThisApp?.eyebrow || 'Why This App',
          title: data.whyThisApp.title || base.whyThisApp?.title || '',
          text: data.whyThisApp.text || base.whyThisApp?.text || '',
          pills:
            Array.isArray(data.whyThisApp.pills) && data.whyThisApp.pills.length > 0
              ? data.whyThisApp.pills
              : base.whyThisApp?.pills || [],
        }
      : base.whyThisApp,
    links: {
      ...(base.links || {}),
      ...(data.links || {}),
    },
    image: mainImage,
    gallery: sanityGallery.length > 0 ? sanityGallery : base.gallery || (mainImage ? [mainImage] : []),
    bannerImage: getSanityImg(data.bannerImage, fullfigma),
    companionImage: getSanityImg(data.companionImage, fullfigma2),
    showcaseImage: getSanityImg(data.showcaseImage, fullfigma3),
  }
}

function HighlightsSliderBand() {
  return (
    <section className="qpa-slider-band" aria-label="Highlights Ticker">
      <div className="qpa-slider-track">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className="qpa-slider-group"
            aria-hidden={dup === 1 ? 'true' : undefined}
          >
            {HIGHLIGHT_TICKER_ITEMS.map((text, idx) => (
              <span key={idx} className="qpa-slider-item">
                <span className="qpa-star" aria-hidden="true">&#9733;</span>
                <span>{text}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default function AppDetail() {
  const { slug } = useParams()
  const localApp = APPS_DATA.find((item) => item.slug === slug) || null
  const [app, setApp] = useState(localApp)
  const [activeImg, setActiveImg] = useState(localApp?.image || '')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const fallbackApp = APPS_DATA.find((item) => item.slug === slug) || null
    setApp(fallbackApp)
    setActiveImg(fallbackApp?.image || '')

    let active = true
    client
      .fetch(SINGLE_APP_QUERY, { slug })
      .then((data) => {
        if (!active || !data) return
        const merged = mergeAppWithSanity(fallbackApp, data)
        setApp(merged)
        setActiveImg(merged?.image || '')
      })
      .catch((err) => {
        console.error('SANITY APP DETAIL ERROR:', err)
      })

    return () => {
      active = false
    }
  }, [slug])

  if (!app) {
    return (
      <main className="app-detail-page">
        <div className="app-detail-container app-detail-empty">
          <span className="app-detail-eyebrow">Application Not Found</span>
          <h1 className="app-detail-title">We couldn&rsquo;t find that app.</h1>
          <Link to="/apps" className="app-detail-btn">
            &lsaquo; Back to All Apps
          </Link>
        </div>
      </main>
    )
  }

  const gallery = app.gallery && app.gallery.length > 0 ? app.gallery : [app.image]
  const pointsBannerSrc = app.bannerImage || fullfigma
  const companionSrc = app.companionImage || fullfigma2
  const showcaseSrc = app.showcaseImage || fullfigma3

  const renderStoreButtons = () => (
    <div className="app-detail-stores">
      {app.links?.apple && (
        <a
          href={app.links.apple}
          target="_blank"
          rel="noopener noreferrer"
          className="app-detail-btn"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
          </svg>
          <span>Apple App Store</span>
        </a>
      )}

      {app.links?.google && (
        <a
          href={app.links.google}
          target="_blank"
          rel="noopener noreferrer"
          className="app-detail-btn"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M3 20.5v-17c0-.83.94-1.3 1.6-.8l14 8.5c.6.37.6 1.23 0 1.6l-14 8.5c-.66.5-1.6.03-1.6-.8z" />
          </svg>
          <span>Google Play</span>
        </a>
      )}

      {app.links?.desktop && (
        <a
          href={app.links.desktop}
          target="_blank"
          rel="noopener noreferrer"
          className="app-detail-btn"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="12" rx="2" />
            <path d="M8 20h8M12 16v4" />
          </svg>
          <span>Desktop / Web</span>
        </a>
      )}
    </div>
  )

  const renderGallery = () => (
    <div className="app-detail-media">
      <div className="app-detail-screen">
        {activeImg && <img src={activeImg} alt={app.name} />}
      </div>

      {gallery.length > 1 && (
        <div className="app-detail-thumbs" role="group" aria-label="App screenshots">
          {gallery.map((src, idx) => (
            <button
              key={idx}
              type="button"
              className={`app-detail-thumb ${activeImg === src ? 'is-active' : ''}`}
              onClick={() => setActiveImg(src)}
              aria-label={`View screenshot ${idx + 1}`}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <main className={`app-detail-page app-page--${app.slug}`}>
      <div className="app-detail-container">
        <nav className="app-detail-nav" aria-label="Breadcrumb">
          <Link to="/apps" className="app-detail-back">
            <span>&lsaquo;</span>
            <span>Back to All Apps</span>
          </Link>
          <span className="app-detail-sep">/</span>
          <span className="app-detail-current">{app.name}</span>
        </nav>

        {/********************* page 1: quran project app layout *********************/}
        {app.slug === 'quran-project-app' && (
          <div className="qpa-motion-wrap">
            <section className="qpa-detail-hero">
              <div className="qpa-detail-intro">
                <div className="app-detail-meta">
                  <span className="app-detail-eyebrow">{app.platform}</span>
                  <span className="app-detail-badge">{app.badge}</span>
                </div>

                <h1 className="app-detail-title">
                  {app.name}
                  <span className="qpa-accent-stroke" aria-hidden="true" />
                </h1>

                <p className="qpa-detail-tagline">{app.tagline}</p>
                <p className="qpa-detail-subtagline">{app.subTagline}</p>
                <p className="qpa-detail-summary">{app.heroSummary}</p>
                <p className="qpa-detail-description">{app.description}</p>

                {renderStoreButtons()}
              </div>

              <div className="qpa-hero-visual">{renderGallery()}</div>
            </section>

            <HighlightsSliderBand />

            <section className="qpa-points-section" aria-label="Core Principles">
              <div className="qpa-points-banner-media">
                <img
                  src={pointsBannerSrc}
                  alt={`${app.name} reading and study experience`}
                  className="qpa-points-banner-img"
                  loading="lazy"
                />
              </div>

              <div className="qpa-points-list">
                {app.pillars?.map((pillar, idx) => (
                  <article
                    key={idx}
                    className="qpa-point-row"
                    style={{ '--stagger': `${idx * 0.12}s` }}
                  >
                    <span className="qpa-point-index">0{idx + 1}</span>
                    <div className="qpa-point-copy">
                      <h2>{pillar.title}</h2>
                      <p>{pillar.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="qpa-features-section" aria-labelledby="qpa-features-heading">
              <div className="qpa-features-header">
                <span className="app-detail-eyebrow">App Capabilities</span>
                <h2 id="qpa-features-heading">Features</h2>
              </div>

              <div className="qpa-features-icon-grid">
                {QPA_FEATURES.map((feat, idx) => (
                  <article
                    key={idx}
                    className="qpa-feature-card"
                    style={{ '--feat-delay': feat.delay }}
                  >
                    <span className="qpa-feature-icon" aria-hidden="true">
                      {feat.icon}
                    </span>
                    <h3>{feat.title}</h3>
                    <p>{feat.text}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}

        {/********************* page 2: umrah & hajj guide layout *********************/}
        {app.slug === 'umrah-hajj-guide' && (
          <div className="uhg-motion-wrap">
            <section className="uhg-detail-banner">
              <div className="uhg-banner-media">{renderGallery()}</div>

              <div className="uhg-banner-copy">
                <div className="app-detail-meta">
                  <span className="app-detail-eyebrow">{app.platform}</span>
                  <span className="app-detail-badge">{app.badge}</span>
                </div>
                <h1 className="app-detail-title">{app.name}</h1>
                <p className="uhg-seeking">{app.tagline}</p>
                <p className="uhg-step-lead">{app.subTagline}</p>
                {app.pilgrimageOverview && (
                  <p className="uhg-pilgrimage-overview">{app.pilgrimageOverview}</p>
                )}
                {renderStoreButtons()}
              </div>
            </section>

            <HighlightsSliderBand />

            <section className="uhg-companion-band">
              <div className="uhg-journey-visual">
                <img
                  src={companionSrc}
                  alt={`${app.name} step-by-step pilgrimage guide`}
                  className="uhg-journey-img"
                  loading="lazy"
                />
              </div>

              <div className="uhg-companion-text-col">
                <span className="app-detail-eyebrow uhg-lined-eyebrow">Pilgrimage Companion</span>
                <h2>{app.heroSummary}</h2>
                <p className="uhg-companion-text">{app.companionIntro}</p>
                <p className="uhg-companion-note">{app.companionSub}</p>
              </div>
            </section>

            <section className="uhg-structured-section">
              <div className="uhg-section-head">
                <span className="app-detail-eyebrow uhg-lined-eyebrow">Ritual Breakdown</span>
                <h2 className="uhg-section-heading">{app.structuredHeading}</h2>
              </div>

              <div className="uhg-structured-grid">
                {app.structuredItems?.map((item, idx) => (
                  <article
                    key={idx}
                    className="uhg-structured-card"
                    style={{ '--uhg-delay': `${idx * 0.08}s` }}
                  >
                    <span className="uhg-card-step">0{idx + 1}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
            </section>

            {app.whyThisApp && (
              <section className="uhg-why-box">
                <span className="app-detail-eyebrow uhg-lined-eyebrow">
                  {app.whyThisApp.eyebrow}
                </span>
                <h2>{app.whyThisApp.title}</h2>
                <p>{app.whyThisApp.text}</p>
                <div className="uhg-pills">
                  {app.whyThisApp.pills?.map((pill, idx) => (
                    <span key={idx} className="uhg-pill">
                      {pill}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/********************* page 3: muslim prayer app layout *********************/}
        {app.slug === 'muslim-prayer-app' && (
          <div className="mpa-motion-wrap">
            <section className="mpa-detail-top">
              <div className="mpa-detail-main">
                <div className="app-detail-meta">
                  <span className="app-detail-eyebrow">{app.platform}</span>
                  <span className="app-detail-badge">{app.badge}</span>
                </div>
                <h1 className="app-detail-title">{app.name}</h1>
                <p className="mpa-detail-tagline">{app.tagline}</p>
                {renderStoreButtons()}

                <div className="mpa-detail-block">
                  <h2>Description</h2>
                  <p>{app.description}</p>
                  <p className="mpa-how-to">{app.howItWorks}</p>
                </div>
              </div>

              <div className="mpa-detail-media">{renderGallery()}</div>
            </section>

            <HighlightsSliderBand />

            <section className="mpa-showcase-band">
              <div className="mpa-showcase-visual">
                <img
                  src={showcaseSrc}
                  alt={`${app.name} prayer times and Qibla preview`}
                  className="mpa-showcase-img"
                  loading="lazy"
                />
              </div>
            </section>

            <section className="mpa-features-panel">
              <div className="mpa-features-header">
                <span className="app-detail-eyebrow mpa-lined-eyebrow">Key Capabilities</span>
                <h2>Features include:</h2>
              </div>

              <ul className="mpa-feature-list">
                {app.features?.map((feat, idx) => (
                  <li
                    key={idx}
                    className="mpa-feature-item"
                    style={{ '--mpa-delay': `${idx * 0.08}s` }}
                  >
                    <span className="mpa-feature-num">0{idx + 1}</span>
                    <span className="mpa-feature-text">{feat}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}
      </div>
    </main>
  )
}