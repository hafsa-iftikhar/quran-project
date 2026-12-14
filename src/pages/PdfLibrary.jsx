import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import pdfIconImg from '../assets/images/pdficon.webp'

// Update these filenames to match your actual images in src/assets/images/
import godImg from '../assets/images/pdfbook12.webp'
import hadithImg from '../assets/images/pdfbook11.webp'
import companionImg from '../assets/images/pdfbook10.webp'
import quranImg from '../assets/images/mainpage.webp'
import coranulImg from '../assets/images/pdfbook9.webp'
import elcoranImg from '../assets/images/pdfbook8.webp'
import prayerImg from '../assets/images/pdfbook7.webp'
import amourImg from '../assets/images/pdfbook6.webp'
import kopahImg from '../assets/images/pdfbook5.webp'
import hajjImg from '../assets/images/pdfbook4.webp'
import koranenImg from '../assets/images/pdfbook3.webp'
import salahImg from '../assets/images/pdfbook2.webp'
import scienceImg from '../assets/images/pdfbook1.webp'

import './PdfLibrary.css'

const PDF_BOOKS_DATA = [
  {
    slug: 'god',
    title: 'God: There Is No Doubt!',
    language: 'English',
    format: 'BOOK',
    pages: '230 Pages',
    description:
      'Reasoned arguments and scientific, philosophical, and natural signs exploring the existence of God.',
    image: godImg,
    pdfs: [
      { label: 'Download PDF', url: '/pdfs/god-there-is-no-doubt.pdf' },
    ],
  },
  {
    slug: 'hadith',
    title: '40 Hadiths sur le Coran (French)',
    language: 'French',
    format: 'BOOK',
    pages: '',
    description:
      'Trente principes clés et plus de 80 narrations pour accompagner l’étude et la pratique du Coran.',
    image: hadithImg,
    pdfs: [
      { label: 'Download PDF', url: '/pdfs/40-hadith-on-the-quran.pdf' },
    ],
  },
  {
    slug: 'companion',
    title: 'The Quran Companion: Quran Wiki',
    language: 'English',
    format: 'BOOK',
    pages: '900 Pages',
    description:
      'Comprehensive study handbook with overviews for all 114 Surahs, themes, charts, and commentaries.',
    image: companionImg,
    pdfs: [
      { label: 'Download PDF', url: '/pdfs/quran-companion-wiki.pdf' },
    ],
  },
  {
    slug: 'quran',
    title: 'The Quran Project',
    language: 'English',
    format: 'BOOK',
    pages: '',
    description:
      'Clear, accessible English translation of the Quran with Surah introductions and helpful appendices.',
    image: quranImg,
    pdfs: [
      { label: 'Download PDF', url: '/pdfs/the-quran-project-english.pdf' },
    ],
  },
  {
    slug: 'coranul',
    title: 'Coranul (The Quran Project Romanian Translation)',
    language: 'Romanian',
    format: 'BOOK',
    pages: '875 Pages',
    description:
      'Traducerea Coranului în limba română, însoțită de introduceri la sură și capitole de studiu.',
    image: coranulImg,
    pdfs: [
      { label: 'Download PDF', url: '/pdfs/coranul-romanian.pdf' },
    ],
  },
  {
    slug: 'elcoran',
    title: 'El Coran (The Quran Project Spanish Translation)',
    language: 'Spanish',
    format: 'BOOK',
    pages: '836 Pages',
    description:
      'Traducción clara del Corán al español con introducciones a cada sura y apéndices temáticos.',
    image: elcoranImg,
    pdfs: [
      { label: 'Download PDF', url: '/pdfs/el-coran-spanish.pdf' },
    ],
  },
  {
    slug: 'prayer',
    title: 'The Muslim Prayer Guide',
    language: 'Arabic & English',
    format: 'BOOK',
    pages: '122 Pages',
    description:
      'Step-by-step guide to Wudu, prayer times, and Salah movements with Arabic and English text.',
    image: prayerImg,
    pdfs: [
      { label: 'Download PDF', url: '/pdfs/muslim-prayer-guide.pdf' },
    ],
  },
  {
    slug: 'amour',
    title: "L'Amour d'Allah",
    language: 'French',
    format: 'BOOK',
    pages: '160 Pages',
    description:
      'Réflexions spirituelles sur la prière et les moyens de renforcer sa proximité avec Allah.',
    image: amourImg,
    pdfs: [
      { label: 'Download PDF', url: '/pdfs/amour-d-allah-french.pdf' },
    ],
  },
  {
    slug: 'kopah',
    title: 'Kopah (The Quran Project Russian Translation)',
    language: 'Russian',
    format: 'BOOK',
    pages: '948 Pages',
    description:
      'Понятный перевод Корана на русский язык с введениями к сурам и познавательными приложениями.',
    image: kopahImg,
    pdfs: [
      { label: 'Download PDF', url: '/pdfs/koran-russian.pdf' },
    ],
  },
  {
    slug: 'hajj',
    title: 'Umrah and Hajj Guide',
    language: 'English',
    format: 'BOOK',
    pages: '112 Pages',
    description:
      'Clear, step-by-step companion walking through the rituals and sequence of Umrah and Hajj.',
    image: hajjImg,
    pdfs: [
      { label: 'Download PDF', url: '/pdfs/umrah-and-hajj-guide.pdf' },
    ],
  },
  {
    slug: 'koranen',
    title: 'KORANEN (The Quran Project Danish Translation)',
    language: 'Danish',
    format: 'BOOK',
    pages: '',
    description:
      'Letforståelig oversættelse af Koranen til dansk med introduktioner til suraerne og bilag.',
    image: koranenImg,
    pdfs: [
      { label: 'Download PDF', url: '/pdfs/koranen-danish.pdf' },
    ],
  },
  {
    slug: 'salah',
    title: 'Love of Allah - Experience the Beauty of Salah',
    language: 'English',
    format: 'BOOK',
    pages: '49 Pages',
    description:
      'Exploring the inner peace, heart presence, and spiritual depth of daily prayer across multiple editions.',
    image: salahImg,
    pdfs: [
      { label: 'English Edition', url: '/pdfs/loveofAllah.pdf' },
      { label: 'Spanish Edition', url: '/pdfs/loveofAllah-SPANISH VERSION.pdf' },
      { label: 'Turkish Translation', url: '/pdfs/loveofAllah-Turkish Translation.pdf' },
      { label: 'Urdu Edition', url: '/pdfs/loveofAllah-Urdu.pdf' },
    ],
  },
  {
    slug: 'science',
    title: 'Scientific Truths and the Quran',
    language: 'English',
    format: 'BOOK',
    pages: '110 Pages',
    description:
      'Examining cosmology, earth sciences, biology, and embryology alongside verses of the Quran.',
    image: scienceImg,
    pdfs: [
      { label: 'English Edition', url: '/pdfs/Scientifictruths.pdf' },
      { label: 'Spanish Edition', url: '/pdfs/Scientifictruths(Spanish).pdf' },
      { label: 'Portuguese Edition', url: '/pdfs/Scientifictruths(Portuguese).pdf' },
    ],
  },
]

export default function PdfLibrary() {
  const [search, setSearch] = useState('')
  const [selectedLang, setSelectedLang] = useState('All')

  const totalPdfFiles = useMemo(
    () => PDF_BOOKS_DATA.reduce((sum, item) => sum + item.pdfs.length, 0),
    []
  )

  const languages = useMemo(() => {
    const unique = Array.from(new Set(PDF_BOOKS_DATA.map((b) => b.language)))
    return ['All', ...unique]
  }, [])

  const filteredBooks = useMemo(() => {
    return PDF_BOOKS_DATA.filter((book) => {
      const matchesLang = selectedLang === 'All' || book.language === selectedLang
      const q = search.trim().toLowerCase()
      const matchesSearch =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.language.toLowerCase().includes(q) ||
        book.description.toLowerCase().includes(q) ||
        book.pdfs.some((p) => p.label.toLowerCase().includes(q))
      return matchesLang && matchesSearch
    })
  }, [search, selectedLang])

  return (
    <main className="pdf-lib-wrapper">
      <div className="pdf-lib-container">
        {/* Editorial Header with Quick Library Stats */}
        <header className="pdf-lib-header">
          <div className="pdf-lib-header-main">
            <span className="pdf-lib-eyebrow">Digital Library</span>
            <h1 className="pdf-lib-title">Free PDF Publications</h1>
            <p className="pdf-lib-subtitle">
              Browse and download complete digital editions and translations directly to your device.
            </p>
          </div>

          <div className="pdf-lib-stats" aria-label="Library overview">
            <div className="pdf-lib-stat">
              <strong>{PDF_BOOKS_DATA.length}</strong>
              <span>Books</span>
            </div>
            <div className="pdf-lib-stat-divider" aria-hidden="true" />
            <div className="pdf-lib-stat">
              <strong>{totalPdfFiles}</strong>
              <span>PDF Files</span>
            </div>
            <div className="pdf-lib-stat-divider" aria-hidden="true" />
            <div className="pdf-lib-stat">
              <strong>{languages.length - 1}</strong>
              <span>Languages</span>
            </div>
          </div>
        </header>

        {/* Search & Language Filter Toolbar */}
        <div className="pdf-lib-toolbar">
          <div className="pdf-lib-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by book title, topic, or language..."
              aria-label="Search PDF publications"
            />
          </div>

          <div className="pdf-lib-filters" role="tablist" aria-label="Filter by language">
            {languages.map((lang) => (
              <button
                key={lang}
                type="button"
                className={`pdf-lib-pill ${selectedLang === lang ? 'is-active' : ''}`}
                onClick={() => setSelectedLang(lang)}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Count Bar */}
        <div className="pdf-lib-count">
          Showing {filteredBooks.length}{' '}
          {filteredBooks.length === 1 ? 'publication' : 'publications'}
        </div>

        {/* Rows List */}
        {filteredBooks.length === 0 ? (
          <div className="pdf-lib-empty">
            <p>No PDF publications matched your search.</p>
            <button
              type="button"
              className="pdf-lib-reset"
              onClick={() => {
                setSearch('')
                setSelectedLang('All')
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="pdf-lib-list">
            {filteredBooks.map((book, index) => (
              <article key={book.slug} className="pdf-lib-row">
                {/* Row Number + Vertical Book Cover */}
                <div className="pdf-lib-media">
                  <span className="pdf-lib-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <Link to={`/products/${book.slug}`} className="pdf-lib-thumb-link">
                    {book.image && (
                      <img
                        src={book.image}
                        alt={book.title}
                        className="pdf-lib-thumb"
                        loading="lazy"
                      />
                    )}
                  </Link>
                </div>

                {/* Middle: Book Name, Short Description & Meta */}
                <div className="pdf-lib-info">
                  <div className="pdf-lib-meta">
                    <span>{book.format}</span>
                    <span>&bull;</span>
                    <span>{book.language}</span>
                    {book.pages && (
                      <>
                        <span>&bull;</span>
                        <span>{book.pages}</span>
                      </>
                    )}
                    <span>&bull;</span>
                    <span>
                      {book.pdfs.length} {book.pdfs.length === 1 ? 'PDF' : 'PDFs'}
                    </span>
                  </div>

                  <h2 className="pdf-lib-book-title">
                    <Link to={`/products/${book.slug}`}>{book.title}</Link>
                  </h2>

                  {book.description && (
                    <p className="pdf-lib-desc">{book.description}</p>
                  )}
                </div>

                {/* Right: PDF Download Buttons */}
                <div className="pdf-lib-actions">
                  {book.pdfs.map((pdfItem, idx) => (
                    <a
                      key={idx}
                      href={pdfItem.url}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pdf-lib-btn"
                    >
                      <img src={pdfIconImg} alt="" className="pdf-lib-btn-icon" />
                      <span>{pdfItem.label}</span>
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}