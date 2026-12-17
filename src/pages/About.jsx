import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import imageUrlBuilder from '@sanity/image-url';
import { client } from '../sanity/client';
import './About.css';

import book1Img from '../assets/images/mainpage2.webp';
import craftImg from '../assets/images/aboutpage.webp';
import calligraphyImg from '../assets/images/aboutpage2.webp';
import pillarIcon1 from '../assets/images/icon1.webp';
import pillarIcon2 from '../assets/images/icon2.webp';
import pillarIcon3 from '../assets/images/icon4.webp';
import lastSectionImg from '../assets/images/lastsection.webp';
import homeBgImg from '../assets/images/homebgimage.webp';

const aboutPageQuery = `*[_type == "aboutPage"][0]{
  heroEyebrow,
  heroHeading,
  ribbonItems,
  missionEyebrow,
  missionStatement,
  missionImage,
  craftEyebrow,
  craftHeading,
  craftBody,
  craftButtonLabel,
  craftImage,
  focusPercent,
  focusBadgeLabel,
  surahCountTarget,
  surahStatSuffix,
  surahStatSub,
  approachImage,
  approachTag,
  approachHeading,
  approachCopyOne,
  approachCopyTwo,
  pillars[]{
    _key,
    id,
    label,
    title,
    description
  },
  principlesEyebrow,
  principlesHeading,
  principleCards[]{
    _key,
    title,
    description,
    alt,
    image
  },
  faqEyebrow,
  faqHeading,
  faqSubtext,
  faqContactLabel,
  faqItems[]{
    _key,
    question,
    answer
  },
  closingEyebrow,
  closingHeading,
  closingDescription,
  closingBackground,
  closingImage
}`;

const builder = imageUrlBuilder(client);
const getSanityImg = (source, fallback) => {
  if (!source?.asset) return fallback;
  try {
    return builder.image(source).url() || fallback;
  } catch {
    return fallback;
  }
};

const DEFAULT_HERO_HEADING = 'ABOUT THE QURAN PROJECT';

const DEFAULT_RIBBON_ITEMS = [
  "Collector's Hardcover Slipcase",
  'Clear Modern English Translation',
  'Surah Context & Thematic Guides',
  'Visual Appendices & Study Notes',
  'Print, Mobile App, PDF & Kindle',
];

const DEFAULT_PILLAR_ICONS = [
  <svg key="p1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z" />
    <path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z" />
  </svg>,
  <svg key="p2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </svg>,
  <svg key="p3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="12" height="16" rx="2" />
    <rect x="13" y="8" width="8" height="12" rx="1.5" fill="#70513E" />
    <line x1="17" y1="17" x2="17.01" y2="17" />
  </svg>,
];

const DEFAULT_PILLARS = [
  {
    id: 'clarity',
    label: 'Clear Translation',
    title: 'Accessible Everyday Language',
    description:
      'We render the meaning of the Quran in natural, clear English so readers can grasp themes, context, and guidance without getting lost in dense phrasing.',
  },
  {
    id: 'context',
    label: 'Thematic Context',
    title: 'Surah Structure & Study Notes',
    description:
      'Section introductions, cross-references, and concise notes help readers follow each Surah’s arc and connect passages across the wider text.',
  },
  {
    id: 'formats',
    label: 'Every Format',
    title: 'Print, Mobile, PDF & Kindle',
    description:
      'Whether reading from a hardcover slipcase at home or browsing notes on the go, our editions are crafted for calm, uninterrupted focus.',
  },
];

const DEFAULT_PRINCIPLE_CARDS = [
  {
    id: 'card-1',
    title: 'Faithful, Readable Translation',
    description:
      'Clear, natural phrasing that preserves the depth and intent of the Quranic message while remaining effortless to read in everyday study.',
    image: pillarIcon1,
    alt: 'Faithful translation icon',
  },
  {
    id: 'card-2',
    title: 'Structured Thematic Guides',
    description:
      'Surah overviews, section headings, and cross-referenced notes give readers clear orientation and help connect key themes across chapters.',
    image: pillarIcon2,
    alt: 'Structured thematic guides icon',
  },
  {
    id: 'card-3',
    title: 'Timeless Print & Digital Craft',
    description:
      'Balanced typography, generous margins, and cohesive layouts crafted to support calm focus whether you read in print or on screen.',
    image: pillarIcon3,
    alt: 'Print and digital craft icon',
  },
];

const DEFAULT_FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'What makes the Quran Project translation distinct from other editions?',
    answer:
      'Our translation focuses on clear, contemporary English paired with concise Surah introductions, thematic headings, and visual appendices—helping readers follow the flow and context of each passage without losing scholarly accuracy.',
  },
  {
    id: 'faq-2',
    question: 'Which formats are available for reading and study?',
    answer:
      'Editions are available in Collector’s Hardcover Slipcase, paperback print editions, Kindle eBooks, downloadable PDFs, and our dedicated mobile app so you can read comfortably at home or on the go.',
  },
  {
    id: 'faq-3',
    question: 'Are these editions suitable for someone reading the Quran for the first time?',
    answer:
      'Yes. Every edition is structured with first-time readers and daily students in mind, featuring accessible language, historical context notes, and clear section breakdowns that remove unnecessary barriers.',
  },
  {
    id: 'faq-4',
    question: 'Do your editions include both Arabic script and English translation?',
    answer:
      'We offer both bilingual Arabic-English study editions and English-only reader editions, allowing you to choose the layout that best fits your personal reading or study routine.',
  },
  {
    id: 'faq-5',
    question: 'Can I order copies for mosques, schools, or community gifting?',
    answer:
      'Yes, we support bulk and community orders for study circles, educational programs, and gifting initiatives. Reach out through our Contact or Editions page for bulk availability.',
  },
];

const About = () => {
  const [aboutData, setAboutData] = useState(null);

  useEffect(() => {
    let active = true;
    client
      .fetch(aboutPageQuery)
      .then((data) => {
        if (active && data) setAboutData(data);
      })
      .catch((error) => {
        console.error('SANITY ABOUT ERROR:', error);
      });
    return () => {
      active = false;
    };
  }, []);

  const heroHeading = aboutData?.heroHeading || DEFAULT_HERO_HEADING;
  const ribbonItems = aboutData?.ribbonItems?.length
    ? aboutData.ribbonItems
    : DEFAULT_RIBBON_ITEMS;
  const pillars = aboutData?.pillars?.length
    ? aboutData.pillars.map((p, idx) => ({
        ...p,
        id: p._key || p.id || `pillar-${idx}`,
      }))
    : DEFAULT_PILLARS;
  const principleCards = aboutData?.principleCards?.length
    ? aboutData.principleCards.map((c, idx) => {
        const fallback = DEFAULT_PRINCIPLE_CARDS[idx % DEFAULT_PRINCIPLE_CARDS.length];
        return {
          ...c,
          id: c._key || c.id || `card-${idx}`,
          image: getSanityImg(c.image, fallback.image),
          alt: c.alt || c.title || fallback.alt,
        };
      })
    : DEFAULT_PRINCIPLE_CARDS;
  const faqItems = aboutData?.faqItems?.length
    ? aboutData.faqItems.map((item, idx) => ({
        ...item,
        id: item._key || item.id || `faq-${idx}`,
      }))
    : DEFAULT_FAQ_ITEMS;

  const focusTarget = Number(aboutData?.focusPercent) || 100;
  const surahTarget = Number(aboutData?.surahCountTarget) || 114;

  const missionPhotoSrc = getSanityImg(aboutData?.missionImage, book1Img);
  const craftPhotoSrc = getSanityImg(aboutData?.craftImage, craftImg);
  const approachPhotoSrc = getSanityImg(aboutData?.approachImage, calligraphyImg);
  const closingBgSrc = getSanityImg(aboutData?.closingBackground, homeBgImg);
  const closingSideSrc = getSanityImg(aboutData?.closingImage, lastSectionImg);

  const [typedText, setTypedText] = useState('');
  const [isDone, setIsDone] = useState(false);

  const missionRef = useRef(null);
  const [missionVisible, setMissionVisible] = useState(false);

  const craftRef = useRef(null);
  const [craftVisible, setCraftVisible] = useState(false);

  const [activePillar, setActivePillar] = useState(pillars[0]?.id || 'clarity');
  const approachRef = useRef(null);
  const [approachVisible, setApproachVisible] = useState(false);
  const [focusCount, setFocusCount] = useState(0);
  const [surahCount, setSurahCount] = useState(0);
  const hasAnimatedCounts = useRef(false);

  useEffect(() => {
    if (pillars.length && !pillars.some((p) => p.id === activePillar)) {
      setActivePillar(pillars[0].id);
    }
  }, [pillars, activePillar]);

  const activePillarIndex = Math.max(
    0,
    pillars.findIndex((item) => item.id === activePillar)
  );
  const currentPillar = pillars[activePillarIndex] || pillars[0];

  const pillarsRef = useRef(null);
  const [pillarsVisible, setPillarsVisible] = useState(false);

  const faqRef = useRef(null);
  const [faqVisible, setFaqVisible] = useState(false);
  const [openFaqId, setOpenFaqId] = useState(faqItems[0]?.id || 'faq-1');

  useEffect(() => {
    if (faqItems.length && openFaqId !== null && !faqItems.some((f) => f.id === openFaqId)) {
      setOpenFaqId(faqItems[0].id);
    }
  }, [faqItems, openFaqId]);

  const closingRef = useRef(null);
  const [closingVisible, setClosingVisible] = useState(false);

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    let index = 0;
    setTypedText('');
    setIsDone(false);

    const interval = setInterval(() => {
      index += 1;
      setTypedText(heroHeading.slice(0, index));

      if (index >= heroHeading.length) {
        clearInterval(interval);
        setIsDone(true);
      }
    }, 65);

    return () => clearInterval(interval);
  }, [heroHeading]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMissionVisible(true);
      setCraftVisible(true);
      setApproachVisible(true);
      setPillarsVisible(true);
      setFaqVisible(true);
      setClosingVisible(true);
      setFocusCount(focusTarget);
      setSurahCount(surahTarget);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === missionRef.current) {
              setMissionVisible(true);
            }
            if (entry.target === craftRef.current) {
              setCraftVisible(true);
            }
            if (entry.target === approachRef.current) {
              setApproachVisible(true);

              if (!hasAnimatedCounts.current) {
                hasAnimatedCounts.current = true;
                const duration = 1350;
                const startTime = performance.now();

                const animateCounters = (now) => {
                  const progress = Math.min((now - startTime) / duration, 1);
                  const eased = 1 - Math.pow(1 - progress, 3);

                  setFocusCount(Math.round(eased * focusTarget));
                  setSurahCount(Math.round(eased * surahTarget));

                  if (progress < 1) {
                    requestAnimationFrame(animateCounters);
                  }
                };

                requestAnimationFrame(animateCounters);
              }
            }
            if (entry.target === pillarsRef.current) {
              setPillarsVisible(true);
            }
            if (entry.target === faqRef.current) {
              setFaqVisible(true);
            }
            if (entry.target === closingRef.current) {
              setClosingVisible(true);
            }

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    if (missionRef.current) observer.observe(missionRef.current);
    if (craftRef.current) observer.observe(craftRef.current);
    if (approachRef.current) observer.observe(approachRef.current);
    if (pillarsRef.current) observer.observe(pillarsRef.current);
    if (faqRef.current) observer.observe(faqRef.current);
    if (closingRef.current) observer.observe(closingRef.current);

    return () => observer.disconnect();
  }, [focusTarget, surahTarget]);

  return (
    <>
      <section className="about-section">
        <div className="about-overlay" />
        <div className="about-inner">
          <div className="about-eyebrow-row">
            <span className="about-eyebrow-line" />
            <span className="about-eyebrow">
              {aboutData?.heroEyebrow || 'Editorial Overview'}
            </span>
            <span className="about-eyebrow-line" />
          </div>

          <h1 className="about-heading" aria-label={heroHeading}>
            <span>{typedText}</span>
            <span
              className={`about-typewriter-cursor ${isDone ? 'about-cursor-blink' : ''}`}
              aria-hidden="true"
            />
          </h1>
        </div>
      </section>

      <section
        id="edition-highlights-slider"
        aria-label="Edition Highlights Slider"
        className="edition-ribbon-section"
      >
        <div className="edition-ribbon-inner">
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

      <section
        ref={missionRef}
        className={`about-mission-section ${missionVisible ? 'is-in-view' : ''}`}
        aria-label="Our Purpose"
      >
        <div className="about-mission-inner">
          <div className="about-mission-left">
            <span className="about-mission-eyebrow">
              {aboutData?.missionEyebrow || 'Elevate How Readers Experience the Text'}
            </span>
            <h2 className="about-mission-statement">
              {aboutData?.missionStatement ||
                'at the Quran Project, we create editions that do more than present words, they clarify meaning, build reflection, and spark lasting connection.'}
            </h2>
          </div>

          <div className="about-mission-right">
            <div className="about-mission-photo-wrap">
              <img
                src={missionPhotoSrc}
                alt="Reading and study edition showcase"
                className="about-mission-photo"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        ref={craftRef}
        className={`about-craft-section ${craftVisible ? 'is-in-view' : ''}`}
        aria-label="Thoughtful Editorial Craft"
      >
        <div className="about-craft-grid">
          <div className="about-craft-content-panel">
            <div className="about-craft-content">
              <span className="about-craft-eyebrow">
                {aboutData?.craftEyebrow || 'Thoughtful Editorial Craftsmanship'}
              </span>

              <h2 className="about-craft-heading">
                {aboutData?.craftHeading || 'Editions That Bring Clarity Beyond the Printed Page'}
              </h2>

              <p className="about-craft-body">
                {aboutData?.craftBody ||
                  "Our publishing work goes beyond presentation—it is built around clarity, context, and timeless reverence. Whether you are beginning your first reading, deepening daily study, or gifting a collector's edition, we design resources that nurture understanding and lasting reflection."}
              </p>

              <Link to="/products" className="about-craft-btn">
                {aboutData?.craftButtonLabel || 'Explore Editions'}
              </Link>
            </div>
          </div>

          <div className="about-craft-media-panel">
            <img
              src={craftPhotoSrc}
              alt="Open study edition and editorial craftsmanship"
              className="about-craft-image"
            />
          </div>
        </div>
      </section>

      <section
        ref={approachRef}
        className={`about-approach-section ${approachVisible ? 'is-in-view' : ''}`}
        aria-label="Bringing the Quran Into Daily Study"
      >
        <div className="about-approach-inner">
          <div className="about-approach-visual">
            <div className="about-approach-top-badge">
              <span className="about-approach-badge-num">{focusCount}%</span>
              <span className="about-approach-badge-label">
                {aboutData?.focusBadgeLabel || 'Reader-Focused Editions'}
              </span>
            </div>

            <div className="about-approach-single-photo-wrap">
              <img
                src={approachPhotoSrc}
                alt="Quran study edition and reflective editorial presentation"
                className="about-approach-photo"
              />
            </div>

            <div className="about-approach-bottom-stat">
              <span className="about-approach-stat-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M12 3v18M5 6.5C7.5 5.5 10 6 12 7.5c2-1.5 4.5-2 7-1v11.5c-2.5-1.5-5-1-7 .5-2-1.5-4.5-2-7-.5V6.5z" />
                </svg>
              </span>
              <div>
                <div className="about-approach-stat-value">
                  {surahCount} {aboutData?.surahStatSuffix || 'Surahs'}
                </div>
                <div className="about-approach-stat-sub">
                  {aboutData?.surahStatSub || 'Structured for Guided Study'}
                </div>
              </div>
            </div>
          </div>

          <div className="about-approach-content">
            <span className="about-approach-pill-tag">
              {aboutData?.approachTag || 'How We Approach Every Edition'}
            </span>

            <h2 className="about-approach-heading">
              {aboutData?.approachHeading || 'Bringing the Quran Into Everyday Reflection'}
            </h2>

            <p className="about-approach-copy">
              {aboutData?.approachCopyOne ||
                'Through clear translation, thoughtful thematic context, and clean editorial layouts, we create editions that help readers engage deeply with the text, strengthen understanding, and carry its guidance into daily life.'}
            </p>

            <p className="about-approach-copy">
              {aboutData?.approachCopyTwo ||
                'Our work brings together scholarly care, readable typography, and accessible formats to support personal study and meaningful learning.'}
            </p>

            <div className="about-approach-tabs" role="tablist" aria-label="Study pillars">
              {pillars.map((pillar) => {
                const isActive = pillar.id === activePillar;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePillar(pillar.id)}
                    className={`about-approach-tab ${isActive ? 'is-active' : ''}`}
                  >
                    {pillar.label}
                  </button>
                );
              })}
            </div>

            {currentPillar && (
              <div className="about-approach-feature-box">
                <span className="about-approach-feature-mark" aria-hidden="true">
                  {DEFAULT_PILLAR_ICONS[activePillarIndex % DEFAULT_PILLAR_ICONS.length]}
                </span>
                <div className="about-approach-feature-text">
                  <h3 className="about-approach-feature-title">{currentPillar.title}</h3>
                  <p className="about-approach-feature-desc">{currentPillar.description}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        ref={pillarsRef}
        className={`about-pillars-section ${pillarsVisible ? 'is-in-view' : ''}`}
        aria-label="Core Publishing Principles"
      >
        <div className="about-pillars-inner">
          <div className="about-pillars-header">
            <span className="about-pillars-eyebrow">
              {aboutData?.principlesEyebrow || 'What Guides Our Work'}
            </span>
            <h2 className="about-pillars-heading">
              {aboutData?.principlesHeading ||
                'Designed for Clarity, Context & Lasting Reflection'}
            </h2>
          </div>

          <div className="about-pillars-grid">
            {principleCards.map((card) => (
              <article key={card.id} className="about-pillar-card">
                <div className="about-pillar-media-box">
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="about-pillar-img"
                  />
                </div>
                <h3 className="about-pillar-title">{card.title}</h3>
                <p className="about-pillar-desc">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={faqRef}
        className={`about-faq-section ${faqVisible ? 'is-in-view' : ''}`}
        aria-label="Frequently Asked Questions"
      >
        <div className="about-faq-inner">
          <div className="about-faq-intro">
            <span className="about-faq-eyebrow">
              {aboutData?.faqEyebrow || 'Common Questions'}
            </span>
            <h2 className="about-faq-heading">
              {aboutData?.faqHeading || 'Everything You Need to Know About Our Editions'}
            </h2>
            <p className="about-faq-subtext">
              {aboutData?.faqSubtext ||
                'Explore details on our translation approach, print and digital formats, and how each edition is designed for meaningful daily reflection.'}
            </p>
            <Link to="/contact" className="about-faq-contact-link">
              {aboutData?.faqContactLabel || 'Still have a question? Contact us'}
            </Link>
          </div>

          <div className="about-faq-list">
            {faqItems.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className={`about-faq-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="about-faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => toggleFaq(item.id)}
                  >
                    <span className="about-faq-question">{item.question}</span>
                    <span className="about-faq-icon" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="12" y1="5" x2="12" y2="19" className="faq-vertical-bar" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </span>
                  </button>

                  <div
                    id={`${item.id}-panel`}
                    role="region"
                    className="about-faq-panel"
                  >
                    <div className="about-faq-panel-inner">
                      <p className="about-faq-answer">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        ref={closingRef}
        id="about-edition-updates"
        aria-label="Edition Updates and Inquiries"
        className={`about-closing-section ${closingVisible ? 'is-in-view' : ''}`}
      >
        <div className="about-closing-bg" aria-hidden="true">
          <img
            src={closingBgSrc}
            alt=""
            className="about-closing-bg-img"
          />
          <div className="about-closing-overlay" />
        </div>

        <div className="about-closing-inner">
          <div className="about-closing-left">
            <p className="about-closing-eyebrow">
              {aboutData?.closingEyebrow || 'Stay Informed & Connect'}
            </p>
            <h2 className="about-closing-heading">
              {aboutData?.closingHeading || 'New Releases & Direct Inquiries'}{' '}
              <span aria-hidden="true">&rsaquo;</span>
            </h2>
            <p className="about-closing-desc">
              {aboutData?.closingDescription ||
                'Get updates on upcoming print editions, companion mobile apps, and PDF & Kindle releases—or reach out directly for gift sets, study circles, and institutional orders.'}
            </p>

            <div className="about-closing-actions">
              <Link to="/contact" className="about-closing-btn">
                Get in Touch <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link to="/apps" className="about-closing-link">
                Explore All Apps
              </Link>
            </div>
          </div>

          <div className="about-closing-right">
            <img
              src={closingSideSrc}
              alt="Featured edition and digital companion showcase"
              className="about-closing-side-img"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
