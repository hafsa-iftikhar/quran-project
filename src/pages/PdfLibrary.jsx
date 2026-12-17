import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import imageUrlBuilder from '@sanity/image-url'
import { client } from '../sanity/client'
import pdfIconImg from '../assets/images/pdficon.webp'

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

const builder = imageUrlBuilder(client)
const getSanityImg = (source, fallback) => {
  if (!source?.asset) return fallback
  try {
    return builder.image(source).url() || fallback
  } catch {
    return fallback
  }
}

const PDF_LIBRARY_PAGE_QUERY = `*[_type == "pdfLibraryPage"][0]{
  eyebrow,
  title,
  subtitle
}`

const PDF_BOOKS_QUERY = `*[_type == "pdfBook"] | order(_createdAt asc){
  _id,
  title,
  "slug": slug.current,
  language,
  format,
  pages,
  description,
  image,
  "singlePdfUrl": pdfFile.asset->url,
  pdfs[]{
    label,
    url,
    "fileUrl": file.asset->url
  }
}`

const DEFAULT_PDF_BOOKS_DATA = [
  {
    slug: 'god',
    title: 'God: There Is No Doubt!',
    language: 'English',
    format: 'BOOK',
    pages: '230 Pages',
    description:
      'Reasoned arguments and scientific, philosophical, and natural signs exploring the existence of God.',
    image: godImg,
    pdfs: [{ label: 'Download PDF', url: '/pdfs/god-there-is-no-doubt.pdf' }],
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
    pdfs: [{ label: 'Download PDF', url: '/pdfs/40-hadith-on-the-quran.pdf' }],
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
    pdfs: [{ label: 'Download PDF', url: '/pdfs/quran-companion-wiki.pdf' }],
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
    pdfs: [{ label: 'Download PDF', url: '/pdfs/the-quran-project-english.pdf' }],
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
    pdfs: [{ label: 'Download PDF', url: '/pdfs/coranul-romanian.pdf' }],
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
    pdfs: [{ label: 'Download PDF', url: '/pdfs/el-coran-spanish.pdf' }],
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
    pdfs: [{ label: 'Download PDF', url: '/pdfs/muslim-prayer-guide.pdf' }],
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
    pdfs: [{ label: 'Download PDF', url: '/pdfs/amour-d-allah-french.pdf' }],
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
    pdfs: [{ label: 'Download PDF', url: '/pdfs/koran-russian.pdf' }],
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
    pdfs: [{ label: 'Download PDF', url: '/pdfs/umrah-and-hajj-guide.pdf' }],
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
    pdfs: [{ label: 'Download PDF', url: '/pdfs/koranen-danish.pdf' }],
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

function PdfDropdown({ bookTitle, pdfs, isOpen, onToggle, onClose }) {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        onClose()
      }
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  return (
    <div className="pdf-lib-dropdown" ref={containerRef}>
      <button
        type="button"
        className={`pdf-lib-btn pdf-lib-dropdown-trigger ${isOpen ? 'is-open' : ''}`}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        onClick={onToggle}
      >
        <img src={pdfIconImg} alt="" className="pdf-lib-btn-icon" />
        <span>Select PDF ({pdfs.length})</span>
        <span className="pdf-lib-caret" aria-hidden="true">
          &#9662;
        </span>
      </button>

      {isOpen && (
        <div
          className="pdf-lib-dropdown-menu"
          role="menu"
          aria-label={`${bookTitle} PDF versions`}
        >
          {pdfs.map((pdfItem, idx) => (
            <a
              key={idx}
              href={pdfItem.url}
              download
              target="_blank"
              rel="noopener noreferrer"
              role="menuitem"
              className="pdf-lib-dropdown-item"
              onClick={onClose}
            >
              <img src={pdfIconImg} alt="" className="pdf-lib-btn-icon" />
              <span>{pdfItem.label}</span>
              <span className="pdf-lib-item-arrow" aria-hidden="true">
                &rsaquo;
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

export default function PdfLibrary() {
  const [selectedLang, setSelectedLang] = useState('All')
  const [openDropdownSlug, setOpenDropdownSlug] = useState(null)
  const [pageData, setPageData] = useState(null)
  const [sanityBooks, setSanityBooks] = useState([])

  useEffect(() => {
    let active = true

    client
      .fetch(PDF_LIBRARY_PAGE_QUERY)
      .then((data) => {
        if (active && data) setPageData(data)
      })
      .catch((err) => {
        console.error('SANITY PDF LIBRARY PAGE ERROR:', err)
      })

    client
      .fetch(PDF_BOOKS_QUERY)
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setSanityBooks(data)
        }
      })
      .catch((err) => {
        console.error('SANITY PDF BOOKS ERROR:', err)
      })

    return () => {
      active = false
    }
  }, [])

  const pdfBooksData = useMemo(() => {
    if (!sanityBooks.length) return DEFAULT_PDF_BOOKS_DATA

    return sanityBooks.map((item, idx) => {
      const fallback = DEFAULT_PDF_BOOKS_DATA[idx % DEFAULT_PDF_BOOKS_DATA.length]
      const mappedPdfs = Array.isArray(item.pdfs)
        ? item.pdfs
            .map((p, pIdx) => ({
              label: p.label || fallback.pdfs?.[pIdx]?.label || 'Download PDF',
              url: p.fileUrl || p.url || fallback.pdfs?.[pIdx]?.url || '',
            }))
            .filter((p) => p.url)
        : []

      const finalPdfs =
        mappedPdfs.length > 0
          ? mappedPdfs
          : item.singlePdfUrl
            ? [{ label: 'Download PDF', url: item.singlePdfUrl }]
            : fallback.pdfs || []

      return {
        slug: item.slug || fallback.slug || item._id || `pdf-${idx}`,
        title: item.title || fallback.title,
        language: item.language || fallback.language,
        format: item.format || fallback.format || 'BOOK',
        pages: item.pages ?? fallback.pages ?? '',
        description: item.description || fallback.description || '',
        image: getSanityImg(item.image, fallback.image),
        pdfs: finalPdfs,
      }
    })
  }, [sanityBooks])

  const totalPdfFiles = useMemo(
    () => pdfBooksData.reduce((sum, item) => sum + (item.pdfs?.length || 0), 0),
    [pdfBooksData]
  )

  const languages = useMemo(() => {
    const unique = Array.from(new Set(pdfBooksData.map((b) => b.language).filter(Boolean)))
    return ['All', ...unique]
  }, [pdfBooksData])

  const filteredBooks = useMemo(() => {
    if (selectedLang === 'All') return pdfBooksData
    return pdfBooksData.filter((book) => book.language === selectedLang)
  }, [pdfBooksData, selectedLang])

  return (
    <main className="pdf-lib-wrapper">
      <div className="pdf-lib-container">
        {/* Clean Editorial Header on Pure White */}
        <header className="pdf-lib-header">
          <div className="pdf-lib-header-main">
            <span className="pdf-lib-eyebrow">
              {pageData?.eyebrow || 'Digital Library'}
            </span>
            <h1 className="pdf-lib-title">
              {pageData?.title || 'Free PDF Publications'}
            </h1>
            <p className="pdf-lib-subtitle">
              {pageData?.subtitle ||
                'Browse and download complete digital editions, translations, and study guides directly to your device at no cost.'}
            </p>
          </div>

          <div className="pdf-lib-stats" aria-label="Library overview">
            <div className="pdf-lib-stat">
              <strong>{pdfBooksData.length}</strong>
              <span>Titles</span>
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

        {/* Language Filter Toolbar */}
        <div className="pdf-lib-toolbar">
          <div className="pdf-lib-filters" role="group" aria-label="Filter by language">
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

        {/* Count & Reset Bar */}
        <div className="pdf-lib-count-bar">
          <span className="pdf-lib-count">
            Showing <strong>{filteredBooks.length}</strong>{' '}
            {filteredBooks.length === 1 ? 'publication' : 'publications'}
            {selectedLang !== 'All' ? ` in ${selectedLang}` : ''}
          </span>
        </div>

        {/* Publications List */}
        <div className="pdf-lib-list">
          {filteredBooks.map((book, index) => (
            <article key={book.slug} className="pdf-lib-row">
              {/* Index + Book Cover */}
              <div className="pdf-lib-media">
                <span className="pdf-lib-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <Link
                  to={`/products/${book.slug}`}
                  className="pdf-lib-thumb-link"
                  aria-label={`View details for ${book.title}`}
                >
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

              {/* Book Info */}
              <div className="pdf-lib-info">
                <div className="pdf-lib-meta">
                  <span className="pdf-lib-badge">{book.language}</span>
                  <span className="pdf-lib-meta-sep">&bull;</span>
                  <span>{book.format}</span>
                  {book.pages && (
                    <>
                      <span className="pdf-lib-meta-sep">&bull;</span>
                      <span>{book.pages}</span>
                    </>
                  )}
                  <span className="pdf-lib-meta-sep">&bull;</span>
                  <span>
                    {book.pdfs.length} {book.pdfs.length === 1 ? 'PDF' : 'PDFs'}
                  </span>
                </div>

                <h2 className="pdf-lib-book-title">
                  <Link to={`/products/${book.slug}`}>
                    <span>{book.title}</span>
                    <span className="pdf-lib-title-arrow" aria-hidden="true">
                      &rsaquo;
                    </span>
                  </Link>
                </h2>

                {book.description && (
                  <p className="pdf-lib-desc">{book.description}</p>
                )}
              </div>

              {/* Download Button or Multi-Version Dropdown */}
              <div className="pdf-lib-actions">
                {book.pdfs.length > 1 ? (
                  <PdfDropdown
                    bookTitle={book.title}
                    pdfs={book.pdfs}
                    isOpen={openDropdownSlug === book.slug}
                    onToggle={() =>
                      setOpenDropdownSlug((prev) =>
                        prev === book.slug ? null : book.slug
                      )
                    }
                    onClose={() => setOpenDropdownSlug(null)}
                  />
                ) : (
                  book.pdfs.map((pdfItem, idx) => (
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
                  ))
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}