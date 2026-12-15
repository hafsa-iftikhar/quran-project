import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import imageUrlBuilder from '@sanity/image-url'
import { client } from '../sanity/client'
import './Products.css'

import book1Img from '../assets/images/product1.webp'
import book2Img from '../assets/images/product2.webp'
import book3Img from '../assets/images/product3.webp'
import book4Img from '../assets/images/product4.webp'
import book5Img from '../assets/images/product5.webp'
import book6Img from '../assets/images/product6.webp'
import book7Img from '../assets/images/product7.webp'
import book8Img from '../assets/images/product8.webp'
import book9Img from '../assets/images/product9.webp'
import book10Img from '../assets/images/product10.webp'
import book11Img from '../assets/images/product11.webp'
import book12Img from '../assets/images/product12.webp'
import book13Img from '../assets/images/product13.3.webp'
import appScreen1 from '../assets/images/screen1.1.webp'
import appScreen2 from '../assets/images/screen2.1.webp'
import appScreen3 from '../assets/images/screen3.1.webp'

const builder = imageUrlBuilder(client)
const getSanityImg = (source, fallback) => {
  if (!source?.asset) return fallback
  try {
    return builder.image(source).url() || fallback
  } catch {
    return fallback
  }
}

const ALL_PRODUCTS_QUERY = `*[_type == "book" || _type == "product"] | order(_createdAt desc){
  _id,
  title,
  "slug": slug.current,
  format,
  language,
  badge,
  shortDescription,
  image
}`

const APP_ROUTE_BY_ID = {
  '14': '/apps/umrah-hajj-guide',
  '15': '/apps/quran-project-app',
  '16': '/apps/muslim-prayer-app',
}

export const defaultBooks = [
  {
    id: '1',
    slug: 'god',
    title: 'God: There Is No Doubt',
    format: 'BOOK',
    language: 'English',
    badge: 'Featured',
    shortDescription:
      'A powerful response to modern atheism. "God: There is No Doubt!" examines evolution, scientific evidence for the Creator, philosophical proofs, and Revelation. Moving readers from doubt to certainty through compelling evidence.',
    image: book1Img,
  },
  {
    id: '2',
    slug: 'hadith',
    title: '40 Hadith on the Quran',
    format: 'BOOK',
    language: 'English',
    badge: '',
    shortDescription:
      'The book revolves around key principles that the Hamil al-Quran (Bearer of the Quran) should understand. These Hadith serve to illustrate the importance of learning and implementing the guidance of the Quran.',
    image: book2Img,
  },
  {
    id: '3',
    slug: 'companion',
    title: 'The Quran Companion: Quran Wiki',
    format: 'BOOK',
    language: 'English',
    badge: 'New',
    shortDescription:
      'The book is based on Quran Wiki, which started as an online project with the aim of consolidating the best available data relating to every Surah and Ayat of the Quran.',
    image: book3Img,
  },
  {
    id: '4',
    slug: 'quran',
    title: 'The Quran Project',
    format: 'BOOK',
    language: 'English',
    badge: '',
    shortDescription:
      'The Quran Projects flagship publication. An easy to understand English translation of the Quran accompanied with Surah (chapter) Introductions and Appendices..',
    image: book4Img,
  },
  {
    id: '5',
    slug: 'coranul',
    title: 'Coranul (The Quran Project Romanian Translation)',
    format: 'BOOK',
    language: 'Romanian',
    badge: 'Bestseller',
    shortDescription:
      'Părțile introductive, precum și capitolele finale au fost traduse din a 8-a ediție a cărții în limba engleză, iar traducerea Coranului, din limba arabă.',
    image: book5Img,
  },
  {
    id: '6',
    slug: 'elcoran',
    title: 'El Coran (The Quran Project Spanish Translation)',
    format: 'BOOK',
    language: 'Spanish',
    badge: '',
    shortDescription:
      'La publicación principal del Proyecto Corán. Una traducción al español del Corán fácil de entender, acompañada de introducciones a las suras (capítulos) y apéndices.',
    image: book6Img,
  },
  {
    id: '7',
    slug: 'prayer',
    title: 'The Muslim Prayer Guide',
    format: 'BOOK',
    language: 'Arabic & English',
    badge: '',
    shortDescription:
      'Easy step-by-step guide to Salah - This book designed for new Muslims and covers everything from Wudu and Prayer times to the words and movements of each prayer presented in both Arabic and English.',
    image: book7Img,
  },
  {
    id: '8',
    slug: 'amour',
    title: 'L’amour d’Allah (French Translation)',
    format: 'BOOK',
    language: 'French',
    badge: '',
    shortDescription:
      'Ce livre met en lumière les dimensions spirituelles de la Salah et constitue une aide précieuse pour celles et ceux qui souhaitent améliorer la qualité de leur prière et se rapprocher d’Allah Tout-Puissant.',
    image: book8Img,
  },
  {
    id: '9',
    slug: 'kopah',
    title: 'Kopah (The Quran Project Russian Translation)',
    format: 'BOOK',
    language: 'Russian',
    badge: '',
    shortDescription:
      'Флагманская публикация проекта «Коран». Понятный перевод Корана на русский язык, сопровождаемый введениями к сурам (главам) и приложениями.',
    image: book9Img,
  },
  {
    id: '10',
    slug: 'hajj',
    title: 'Umrah and Hajj Guide',
    format: 'BOOK',
    language: 'English',
    badge: '',
    shortDescription:
      'A simple guide to performing Umrah and Hajj step-by-step, tailored to help you seek the pleasure of Allah. Embark on your spiritual journey using the Umrah and Hajj Guide – from the Quran Project',
    image: book10Img,
  },
  {
    id: '11',
    slug: 'koranen',
    title: 'KORANEN (The Quran Project Danish Translation)',
    format: 'BOOK',
    language: 'Danish',
    badge: '',
    shortDescription:
      'Flagskibspublikationen fra Quran Project. En letforståelig oversættelse af Koranen til dansk, ledsaget af introduktioner til suraerne (kapitlerne) og bilag.',
    image: book11Img,
  },
  {
    id: '12',
    slug: 'salah',
    title: 'Love of Allah - Experience the Beauty of Salah',
    format: 'BOOK',
    language: 'English',
    badge: '',
    shortDescription:
      'This book highlights the spiritual dimensions of the Salah and is an excellent aid in helping those who want to increase the quality of their prayer and closeness to Allah Almighty.',
    image: book12Img,
  },
  {
    id: '13',
    slug: 'science',
    title: 'Scientific Truths and the Quran',
    format: 'BOOK',
    language: 'English',
    badge: '',
    shortDescription:
      'In this publication from the Quran Project, some of the most significant scientific truths foretold in the Quran are analysed.',
    image: book13Img,
  },
  {
    id: '14',
    slug: 'umrah-hajj-guide',
    href: '/apps/umrah-hajj-guide',
    title: 'Umrah and Hajj Guide',
    format: 'APP',
    language: 'iOS & Android',
    badge: 'App',
    shortDescription:
      'A simple guide to performing Umrah and Hajj step-by-step, tailored to help you seek the pleasure of Allah. Embark on your spiritual journey using the Umrah and Hajj Guide from the Quran Project',
    image: appScreen1,
  },
  {
    id: '15',
    slug: 'quran-project-app',
    href: '/apps/quran-project-app',
    title: 'The Quran Project App (official)',
    format: 'APP',
    language: 'iOS & Android',
    badge: 'New',
    shortDescription:
      'A thoughtfully designed app that makes engaging with the Qur’an simple, effortless and accessible for everyone & everywhere.',
    image: appScreen2,
  },
  {
    id: '16',
    slug: 'muslim-prayer-app',
    href: '/apps/muslim-prayer-app',
    title: 'Muslim Prayer App',
    format: 'APP',
    language: 'iOS & Android',
    badge: '',
    shortDescription:
      'Muslim Prayer App is designed for new Muslims to be able to pray. Easy to use and very simple to follow. Available online at www.muslimprayerapp.com, on Android and iOS devices.',
    image: appScreen3,
  },
]

const getItemHref = (item) => {
  if (item.href) return item.href
  if (APP_ROUTE_BY_ID[item.id]) return APP_ROUTE_BY_ID[item.id]
  if (item.slug?.startsWith('/apps/')) return item.slug
  return `/products/${encodeURIComponent(item.slug || item.id)}`
}

export default function Products() {
  const [books, setBooks] = useState(defaultBooks)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    client
      .fetch(ALL_PRODUCTS_QUERY)
      .then((data) => {
        if (!active) return
        if (Array.isArray(data) && data.length > 0) {
          const formatted = data.map((item, idx) => {
            const fallback = defaultBooks[idx % defaultBooks.length]
            const slugValue = item.slug || fallback.slug || item._id
            return {
              id: item._id || `book-${idx}`,
              slug: slugValue,
              href: fallback.href || '',
              title: item.title || fallback.title,
              format: item.format || fallback.format,
              language: item.language || fallback.language,
              badge: item.badge || '',
              shortDescription: item.shortDescription || fallback.shortDescription,
              image: getSanityImg(item.image, fallback.image),
            }
          })
          setBooks(formatted)
        }
      })
      .catch((err) => {
        console.error('SANITY PRODUCTS ERROR:', err)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <main className="products-page">
      {/***************** SECTION : 01 *******************/}
      <section className="products-hero" aria-label="All Books and Editions">
        <div className="products-hero-inner">
          <p className="products-eyebrow">Complete Catalogue</p>
          <h1 className="products-title">
            All Books &amp; Editions
          </h1>
          <p className="products-subtitle">
            Browse collector slipcases, translations, Surah guides, and study
            volumes. Select any book to view its full details.
          </p>
        </div>
      </section>

      {/***************** SECTION : 02 *******************/}
      <section className="products-catalogue" aria-label="Book Listing">
        <div className="products-catalogue-inner">
          <div className="products-count-row">
            <span>
              {loading
                ? 'Loading books...'
                : `Showing ${books.length} ${
                    books.length === 1 ? 'book' : 'books'
                  }`}
            </span>
          </div>

          <div className="products-grid">
            {books.map((book) => {
              const targetHref = getItemHref(book)

              return (
                <article key={book.id} className="product-card">
                  <Link to={targetHref} className="product-card-media">
                    {book.badge && (
                      <span className="product-card-badge">{book.badge}</span>
                    )}
                    <img
                      src={book.image}
                      alt={book.title}
                      className="product-card-img"
                    />
                  </Link>

                  <div className="product-card-body">
                    <div className="product-card-meta">
                      <span>{book.format}</span>
                      <span>&bull;</span>
                      <span>{book.language}</span>
                    </div>

                    <h2 className="product-card-title">
                      <Link to={targetHref}>{book.title}</Link>
                    </h2>

                    <p className="product-card-desc">{book.shortDescription}</p>

                    <div className="product-card-footer">
                      <Link to={targetHref} className="product-card-link">
                        {book.format === 'APP' ? 'View App →' : 'View Details →'}
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}