import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import imageUrlBuilder from '@sanity/image-url'
import { client } from '../sanity/client'
import './Apps.css'

import appScreenOne from '../assets/images/mockup3.webp'
import appScreenTwo from '../assets/images/mockup2.webp'
import appScreenThree from '../assets/images/mockup1.webp'
import appsFeatureImg from '../assets/images/Appimagewithoutbg.webp'

const builder = imageUrlBuilder(client)
const getSanityImg = (source, fallback) => {
  if (!source?.asset) return fallback
  try {
    return builder.image(source).url() || fallback
  } catch {
    return fallback
  }
}

const APPS_PAGE_QUERY = `*[_type == "appsPage"][0]{
  eyebrow,
  title,
  subtitle,
  showcaseEyebrow,
  showcaseTitle,
  storyImage,
  storyEyebrow,
  storyTitle,
  storyParagraphOne,
  storyParagraphTwo,
  highlightsEyebrow,
  highlightsTitle,
  highlights[]{
    _key,
    num,
    title,
    text
  }
}`

const APPS_LIST_QUERY = `*[_type == "appItem"] | order(_createdAt asc){
  _id,
  name,
  "slug": slug.current,
  platform,
  image
}`

const DEFAULT_SHOWCASE_APPS = [
  {
    slug: 'quran-project-app',
    name: 'The Quran Project App',
    platform: 'iOS & Android',
    image: appScreenOne,
  },
  {
    slug: 'muslim-prayer-app',
    name: 'The Muslim Prayer Guide',
    platform: 'iOS & Android',
    image: appScreenTwo,
  },
  {
    slug: 'umrah-hajj-guide',
    name: 'Umrah & Hajj Guide',
    platform: 'Mobile & Web',
    image: appScreenThree,
  },
]

const DEFAULT_WHY_USE_HIGHLIGHTS = [
  {
    key: 'highlight-1',
    num: '01',
    title: 'Offline Ready',
    text: 'Download content once and read or reference guides anytime without needing a constant connection.',
    stagger: '0s',
  },
  {
    key: 'highlight-2',
    num: '02',
    title: 'Thoughtful Design',
    text: 'Clean typography and distraction-free layouts built for comfortable everyday reading.',
    stagger: '0.12s',
  },
  {
    key: 'highlight-3',
    num: '03',
    title: 'Always Accessible',
    text: 'Built to support learners across mobile and web so your study stays in sync.',
    stagger: '0.24s',
  },
]

export default function Apps() {
  const pageRef = useRef(null)
  const [visibleMap, setVisibleMap] = useState({})
  const [pageData, setPageData] = useState(null)
  const [sanityApps, setSanityApps] = useState([])

  useEffect(() => {
    let active = true

    client
      .fetch(APPS_PAGE_QUERY)
      .then((data) => {
        if (active && data) setPageData(data)
      })
      .catch((err) => {
        console.error('SANITY APPS PAGE ERROR:', err)
      })

    client
      .fetch(APPS_LIST_QUERY)
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setSanityApps(data)
        }
      })
      .catch((err) => {
        console.error('SANITY APPS LIST ERROR:', err)
      })

    return () => {
      active = false
    }
  }, [])

  const showcaseApps =
    sanityApps.length > 0
      ? sanityApps.map((app, index) => {
          const fallback = DEFAULT_SHOWCASE_APPS[index % DEFAULT_SHOWCASE_APPS.length]
          return {
            slug: app.slug || fallback.slug,
            name: app.name || fallback.name,
            platform: app.platform || fallback.platform,
            image: getSanityImg(app.image, fallback.image),
          }
        })
      : DEFAULT_SHOWCASE_APPS

  const highlights =
    pageData?.highlights?.length > 0
      ? pageData.highlights.map((item, idx) => {
          const fallback =
            DEFAULT_WHY_USE_HIGHLIGHTS[idx % DEFAULT_WHY_USE_HIGHLIGHTS.length]
          return {
            key: item._key || `highlight-${idx + 1}`,
            num: item.num || String(idx + 1).padStart(2, '0'),
            title: item.title || fallback.title,
            text: item.text || fallback.text,
            stagger: `${idx * 0.12}s`,
          }
        })
      : DEFAULT_WHY_USE_HIGHLIGHTS

  const storyImgSrc = getSanityImg(pageData?.storyImage, appsFeatureImg)

  useEffect(() => {
    const rootEl = pageRef.current
    if (!rootEl) return

    const targets = rootEl.querySelectorAll('[data-scroll-reveal]')
    if (!targets.length) return

    if (typeof IntersectionObserver === 'undefined') {
      const allVisible = {}
      targets.forEach((el) => {
        const key = el.getAttribute('data-scroll-reveal')
        if (key) allVisible[key] = true
      })
      setVisibleMap(allVisible)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const key = entry.target.getAttribute('data-scroll-reveal')
            if (key) {
              setVisibleMap((prev) => (prev[key] ? prev : { ...prev, [key]: true }))
            }
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    targets.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [pageData, showcaseApps.length])

  const revealClass = (key) => (visibleMap[key] ? 'is-visible' : '')

  return (
    <main ref={pageRef} className="apps-page">
      {/* Section 1: Hero Banner with Folio Animations */}
      <section className="apps-hero" aria-labelledby="apps-hero-title">
        <div className="apps-hero-inner">
          <p className="apps-eyebrow">
            {pageData?.eyebrow || 'Digital Applications'}
          </p>
          <h1 id="apps-hero-title" className="apps-title">
            {pageData?.title || 'Our Mobile & Web Apps'}
          </h1>
          <p className="apps-subtitle">
            {pageData?.subtitle ||
              'Explore our applications crafted for effortless reading, daily guidance, and deeper study on the go.'}
          </p>
        </div>
      </section>

      {/* Section 2: Three Studio Mobile Mockups + App Names Below */}
      <section className="apps-showcase" aria-label="Featured Applications">
        <div className="apps-showcase-container">
          <div
            data-scroll-reveal="showcase-head"
            className={`apps-showcase-head scroll-reveal ${revealClass('showcase-head')}`}
          >
            <span className="apps-section-eyebrow">
              {pageData?.showcaseEyebrow || 'Featured Suite'}
            </span>
            <h2 className="apps-section-title">
              {pageData?.showcaseTitle || 'Select an App to Explore'}
            </h2>
          </div>

          <div className="apps-phones-row">
            {showcaseApps.map((app, index) => (
              <article
                key={app.slug}
                data-scroll-reveal={`phone-${index}`}
                className={`app-phone-item scroll-reveal ${revealClass(`phone-${index}`)}`}
                style={{ '--stagger': `${index * 0.14}s` }}
              >
                <Link
                  to={`/apps/${app.slug}`}
                  className="app-phone-link"
                  aria-label={`View details for ${app.name}`}
                >
                  <div className="iphone-mockup">
                    <span className="iphone-btn-silent" aria-hidden="true" />
                    <span className="iphone-btn-vol-up" aria-hidden="true" />
                    <span className="iphone-btn-vol-down" aria-hidden="true" />
                    <span className="iphone-btn-power" aria-hidden="true" />

                    <div className="iphone-chassis">
                      <div className="iphone-bezel">
                        <div className="iphone-island" aria-hidden="true" />
                        <div className="iphone-screen">
                          {app.image && (
                            <img
                              src={app.image}
                              alt={app.name}
                              className="iphone-screen-img"
                              loading="lazy"
                            />
                          )}
                        </div>
                        <div className="iphone-home-indicator" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                  <span className="iphone-ground-shadow" aria-hidden="true" />
                </Link>

                <div className="app-phone-caption">
                  <span className="app-phone-platform">{app.platform}</span>
                  <h3 className="app-phone-name">
                    <Link to={`/apps/${app.slug}`}>
                      <span>{app.name}</span>
                      <span className="app-name-arrow" aria-hidden="true">
                        &rsaquo;
                      </span>
                    </Link>
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Left Image & Right Editorial Text */}
      <section className="apps-story" aria-labelledby="apps-story-title">
        <div className="apps-story-container">
          <div
            data-scroll-reveal="story-media"
            className={`apps-story-media scroll-reveal-left ${revealClass('story-media')}`}
          >
            <img
              src={storyImgSrc}
              alt="Digital reading and study experience across devices"
              className="apps-story-img"
              loading="lazy"
            />
          </div>

          <div
            data-scroll-reveal="story-content"
            className={`apps-story-content scroll-reveal-right ${revealClass('story-content')}`}
          >
            <span className="apps-story-eyebrow">
              {pageData?.storyEyebrow || 'Built for Everyday Study'}
            </span>
            <h2 id="apps-story-title" className="apps-story-title">
              {pageData?.storyTitle ||
                'Bringing Authentic Knowledge Closer to Your Daily Routine'}
            </h2>
            <p className="apps-story-text">
              {pageData?.storyParagraphOne ||
                'Each application in our digital suite is designed to complement our printed editions and PDF library—combining clear translations, structured study guides, and intuitive navigation in a calm, readable interface.'}
            </p>
            <p className="apps-story-text">
              {pageData?.storyParagraphTwo ||
                'Whether you are reviewing a Surah on your commute, learning step-by-step prayer essentials, or preparing for pilgrimage, every tool stays completely free and easy to use.'}
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Why Use Our App */}
      <section className="apps-highlights" aria-labelledby="why-use-app-heading">
        <div className="apps-highlights-container">
          <div
            data-scroll-reveal="highlights-head"
            className={`apps-highlights-head scroll-reveal ${revealClass('highlights-head')}`}
          >
            <span className="apps-section-eyebrow">
              {pageData?.highlightsEyebrow || 'Key Advantages'}
            </span>
            <h2 id="why-use-app-heading" className="apps-highlights-heading">
              {pageData?.highlightsTitle || 'Why Use Our App'}
            </h2>
          </div>

          <div className="apps-highlights-grid">
            {highlights.map((item) => (
              <div
                key={item.key}
                data-scroll-reveal={item.key}
                className={`apps-highlight-item scroll-reveal ${revealClass(item.key)}`}
                style={{ '--stagger': item.stagger }}
              >
                <span className="apps-highlight-num">{item.num}</span>
                <h3 className="apps-highlight-title">{item.title}</h3>
                <p className="apps-highlight-text">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
