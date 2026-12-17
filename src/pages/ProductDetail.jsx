import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import imageUrlBuilder from '@sanity/image-url'
import { client } from '../sanity/client'
import { defaultBooks } from './Products'
import './ProductDetail.css'
import pdfIconImg from '../assets/images/pdficon.webp'
import kindleIconImg from '../assets/images/kindleicon.webp'
import printIconImg from '../assets/images/printicon.webp'
import cartIconImg from '../assets/images/addtocarticon.webp'

const builder = imageUrlBuilder(client)
const getSanityImg = (source, fallback) => {
  if (!source?.asset) return fallback
  try {
    return builder.image(source).url() || fallback
  } catch {
    return fallback
  }
}

const SINGLE_BOOK_QUERY = `*[(_type == "book" || _type == "product") && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  format,
  language,
  badge,
  dimensions,
  weight,
  pages,
  shortDescription,
  audience,
  whatsInside,
  longDescription,
  "pdfUrl": pdfFile.asset->url,
  "mouPdfUrl": mouPdfFile.asset->url,
  kindleUrl,
  cartUrl,
  image
}`

const bookSpecsBySlug = {
  god: {
    dimensions: '13.97 × 21.59 cm',
    weight: '500 g',
    pages: '230 Pages',
    audience: [
      "Seekers questioning God's existence",
      'Skeptics wanting intellectual honesty',
      'New Muslims building foundations of faith',
      'Students facing atheistic arguments in university',
      'Parents equipping children against doubt',
      'Educators teaching Islamic studies',
      'Believers seeking intellectual certainty',
      'Anyone ready to move from questions to answers',
    ],
    whatsInside: [
      'Chapter 1: Discovery of God',
      'Chapter 2: Signs (Ayat)',
      'Chapter 3: Doubt and Certainty',
      'Chapter 4: Evolution - Pseudoscience and Science Fiction',
      'Chapter 5: The Mathematical Mystery',
      'Chapter 6: Scientific Evidence',
      'Chapter 7: Arguments from Philosophy',
      'Chapter 8: Consequences of Atheism and Social Darwinism',
      'Chapter 9: The Fitrah (Natural Disposition)',
      'Chapter 10: The Miracle of Language',
      'Chapter 11: Revelation from God',
      'Chapter 12: Manifestations of the Unseen',
      'Chapter 13: Who Is God?',
    ],
    longDescription: [
      'God: There is No Doubt! presents the case for the existence of God grounded in reason and evidence. It confronts the major atheist arguments head-on, exposing their flaws and inconsistencies, and demonstrates that belief in God is not a matter of blind faith but the most rational conclusion to which the evidence leads - evidence that is not merely plausible but undeniable. Structured across thirteen carefully developed chapters, it takes the reader on a journey from doubt to certainty.',
      'Written for sincere seekers of truth, God: There Is No Doubt! demonstrates that the signs of God are everywhere, within the human soul and across the cosmos. Doubt may obscure the heart, but reason, revelation and reality all converge on a single conclusion: God is and in this, there is no doubt.',
    ],
    pdfUrl: '/pdfs/God-thereisnodoubt.pdf',
    pdfs: [],
    kindleUrl: 'https://www.amazon.co.uk/dp/B0GJ2XGM7X',
    cartUrl: 'https://www.quranproject.org/God-There-Is-No-Doubt-19-p',
  },
  hadith: {
    title: '40 Hadiths sur le Coran (French)',
    shortDescription:
      "Le livre s'articule autour de 30 principes clés que le Hāmil al-Qur'ān (Porteur du message coranique) doit comprendre ; ces principes fondamentaux sont exposés dans plus de 80 narrations et d'enseignements.",
    whatsInside: [
      'Principe 1 : La majestueuse sublimité du Saint Coran, le Verbe de Dieu',
      'Principe 2 : Pureté, perfection et surveillance divine du Saint Coran',
      'Principe 3 : Douter du Saint Coran est pure mécréance',
      'Principe 4 : Un niveau de prophétie',
      'Principe 5 : Réciter le Saint Coran est une illumination pour le fidèle',
      'Principe 6 : L’intercession infaillible du Saint Coran',
      'Principe 7 : Le Saint Coran est un guide : placé en avant, il te guide vers le Paradis ; relégué en arrière, il te laisse t’égarer en Enfer.',
      'Principe 8 : Le Saint Coran est une preuve – pour ou contre toi',
      'Principe 9 : Invite à l’Islam à l’aide du Saint Coran',
      'Principe 10 : Les meilleurs des musulmans',
      'Principe 11 : De toute la création, qui possède la foi la plus stupéfiante ?',
      'Principe 12 : Dieu Seul légifère',
      'Principe 13 : Discorde, désunion et luttes intestines : conséquences directes de la gouvernance non conforme aux préceptes coraniques',
      'Principe 14 : Le mérite d’étudier et de transmettre les sciences coraniques',
      'Principe 15 : Parents honorés par une progéniture dédiée au Saint Coran',
      'Principe 16 : Mise en garde : éviter les faux enseignants du Saint Coran',
      'Principe 17 : Mise en garde à l’égard de ceux qui utilisent le Saint Coran à mauvais escient',
      'Postulat 18 : Mise en garde à l’égard de ceux qui interprètent à tort le Saint Coran sans sincérité, ni science et uniquement guidés par la passion',
      'Principe 19 : La polémique',
      'Principe 20 : Méditation (tadabbur) sur les sens profonds du Saint Coran',
      'Principe 21 : Usages et mérites de la récitation du Saint Coran',
      'Principe 22 : La relation du Prophète Mohammed صلى الله عليه وسلم avec le Saint Coran',
      'Principe 23 : Le Saint Coran en mouvement',
      'Principe 24 : Mérite de l’Adepte du Saint Coran',
      'Principe 25 : Le défaut de réviser le Saint Coran en prière cause l’oubli',
      'Principe 26 : Celui qui s’attache fermement au Saint Coran ne s’égare jamais',
      'Principe 27 : Le rôle du Saint Coran en période de tribulations et de confusions',
      'Principe 28 : « Dédiez-vous à l’étude du Livre de Dieu et conformez-vous à ses enseignements ! »',
      'Principe 29 : L’Humanité perdra la compréhension du Saint Coran',
      'Principe 30 : L’épanouissement du cœur à l’aide du Saint Coran',
    ],
    longDescription: [
      "Le livre original a été édité pour accompagner la version arabe du Saint Coran, publié par le Qur'an Project. Conçu pour servir de manuel rapide à l'utilisateur, les détails y ont été réduits au strict minimum. Plusieurs lacunes ont ainsi été constatées par la suite, telles que des narrations dépourvues de chaînes de transmission (isnâd) et un nombre total de hadiths excédant la quarantaine, en contradiction apparente avec l'intitulé du recueil ! La deuxième édition répond à ces préoccupations. Chaque récit est dorénavant accompagné de sa chaîne de transmission ainsi qu'un support référentiel amplement élaboré en notes de bas de page.",
      "Le livre s'articule autour de 30 principes clés que le Hāmil al-Qur'ān (Porteur du message coranique) doit comprendre ; ces principes fondamentaux sont exposés dans plus de 80 narrations et d'enseignements. Parmi ces récits, 40 hadiths prophétiques relatifs au Saint Coran font l'objet d'une attention particulière, en raison de leur importance et leur pertinence à notre époque. Ces 40 hadiths permettront de comprendre la nécessité absolue de l'étude du Saint Coran et de la mise en œuvre de ses orientations.",
      "Les récits qui constituent ce recueil ont été choisis dans le but premier d'établir des postulats de base dans notre esprit. À l'heure des plus virulentes tribulations (fitan), où les érudits, sages défenseurs de la vérité sont persécutés, réduits au silence, emprisonnés ou même tués ; où la masse des musulmans comprend mal sa responsabilité vis-à-vis du Saint Coran, nous espérons, plaise à Dieu, que cette anthologie sera d'un apport notable à l'éveil des consciences. Un commentaire audio des principaux hadiths, présenté au cours d'une conférence, ainsi que la version PDF du livre sont disponibles et téléchargeables, librement et sans contrepartie, sur le site www.quranproject.org",
      "Le lecteur, au terme de l'analyse de cette collection de hadiths, pourra en tirer le bon conseil, à l'intention de l'Adepte du Saint Coran (Hâmil al-Qur'ân). Le livre, dans son enchaînement, présente de prime abord la conduite à tenir dans l'apprentissage et l'examen du Texte coranique ; puis il examine l'authenticité des récits et enfin, il clôture l'ouvrage avec une liste de supplications tirées du Saint Coran.",
    ],
    pdfUrl: '/pdfs/40 Hadith - French.pdf',
    pdfs: [],
    kindleUrl: 'https://www.amazon.com',
    cartUrl: 'https://www.quranproject.org/40-Hadith-on-the-Quran-3-p',
  },
  companion: {
    title: 'The Quran Companion: Quran Wiki',
    dimensions: '16.5 × 24 × 4.5 cm',
    weight: '1.54 kg',
    pages: '900 Pages',
    shortDescription:
      "The book is based on Qur'an Wiki, which started as an online project with the aim of consolidating the best available data relating to every Surah and Ayat of the Qur'an.",
    whatsInside: [
      'Themes of the Surahs and connections/relationships between them',
      'Important key words, background reasons for revelation, and relevant hadith',
      'Lessons and guidance with line-graphs, pie-charts, manuscripts, dictionaries, and commentaries in English & Arabic',
      'All 114 Surah overviews serving as a study handbook/companion',
    ],
    longDescription: [
      "New Book: The Qur'an Companion Book: Qur'an Wiki.",
      "The book is based on Qur'an Wiki, which started as an online project with the aim of consolidating the best available data relating to every Surah and Ayat of the Qur'an. Information on the themes of the Surahs, connections and relationships between them, important key words, background reasons for revelation, relevant hadith, lessons and guidance along with tools such as line-graphs, pie-charts, manuscripts, dictionaries, multiple Qur'anic commentaries in English and Arabic, were combined together to produce a treasure-trove of information.",
      'The book includes all 114 Surah overviews and serves as a handbook/companion to the study of the Qur\'an.',
    ],
    pdfUrl: '/pdfs/QuranWiki.pdf',
    pdfs: [],
    kindleUrl: 'https://www.amazon.com',
    cartUrl: 'https://www.quranproject.org/The-Quran-Companion-Quran-Wiki-7-p',
  },
  quran: {
    title: 'The Quran Project',
    shortDescription:
      "The Qur'an Project's flagship publication. An easy to understand English translation of the Qur'an accompanied with Surah (chapter) Introductions and Appendices.",
    audience: [
      'Non-Muslim',
      'Muslim - Buying For Non-Muslim',
      'Muslim - Buying For Muslim',
    ],
    whatsInside: [
      'An easy to understand complete English translation',
      'Surah (chapter) Introductions',
      "Introduction to the Study of the Qur'an",
      'Biography of The Prophet Muhammad',
      "Preservation of the Qur'an",
      "Scientific Miracles of The Qur'an",
      'Old and New Testament Prophecies of Prophet Muhammad',
      'Short Guide to Prayer',
      'Women in Islam',
      'Frequently Asked Questions about Islam',
    ],
    longDescription: [
      "This is the Qur'an Project's flagship publication. An easy to understand English translation of the Qur'an accompanied with Surah (chapter) introductions and appendices. It has been produced specifically for a non-Muslim / beginner audience and hence its style is simple and straight-forward. Thousands of people (worldwide and from nearly every country of the world) have ordered their copies and the feedback has been phenomenal.",
      '"It took me nearly 2 years to embrace Islam because all the research I did was scattered throughout various books. Alhamdulillah with the production of this beautiful Qur\'an (translation) everything you need is contained within its pages in a simple, inspiring and informative way."',
      '"Quran (Translation) by Quran Project has been an amazing read especially the introductory chapters which aid in understanding the reasoning for revelation."',
      '"I have started reading this translation...it\'s brilliant! It\'s in simple English, yet gives a contextual background of the time it was revealed."',
      '"[The] Quran Project has played a big role in my life as its 1 of the reason I became Muslim and one other member in my family. We found it easy to read as it was translated in simple English, the scientific facts in the back of the book really helped to strengthen our faith in Qur\'an."',
      '"The actual book was superb. It was beautifully designed and surprisingly fragrant. The layout inside is clear, crisp and uncomplicated. I\'m very happy with it."',
      '"Thank you so much, I ordered a Quran (translation) over a year ago, and after reading I reverted to Islam, previously I was Christian. I am so happy. Thank you."',
    ],
    pdfUrl: '/pdfs/thequran.pdf',
    pdfs: [],
    kindleUrl:
      'https://www.amazon.co.uk/Quran-Project-B-al-Mehri-ebook/dp/B087FBP47D/ref=sr_1_1?dchild=1&qid=1593131877&refinements=p_27%3AThe%20Quran%20Project%20A.B.%20al-Mehri&s=digital-text&sr=1-1&text=The%20Quran%20Project%20A.B.%20al-Mehri',
    cartUrl: 'https://www.quranproject.org/The-Quran-Project-1-p',
  },
  coranul: {
    title: 'Coranul (The Quran Project Romanian Translation)',
    dimensions: '16.5 × 24 × 5 cm',
    weight: '1.48 kg',
    pages: '875 Pages',
    shortDescription:
      'Părțile introductive, precum și capitolele finale au fost traduse din a 8-a ediție a cărții în limba engleză, iar traducerea Coranului, din limba arabă.',
    longDescription: [
      'Traducerea este realizată de către echipa Islam4RO, sub conducerea lui Gabriel al Romaani.',
      'Părțile introductive, precum și capitolele finale au fost traduse din a 8-a ediție a cărții în limba engleză, iar traducerea Coranului, din limba arabă.',
      'Dorim să le mulțumim pentru efort și dedicare tuturor celor implicați în acest proiect. Fie ca Allah să o accepte (amin).',
    ],
    pdfUrl: '/pdfs/Coranu.pdf',
    pdfs: [],
    kindleUrl: 'https://www.amazon.com',
    cartUrl: 'https://www.quranproject.org/Coranul-The-Quran-Project-Romanian-Translation-8-p',
  },
  elcoran: {
    title: 'El Coran (The Quran Project Spanish Translation)',
    dimensions: '16.5 × 24 × 5 cm',
    weight: '1.36 kg',
    pages: '836 Pages',
    shortDescription:
      'La publicación principal del Proyecto Corán. Una traducción al español del Corán fácil de entender, acompañada de introducciones a las suras (capítulos) y apéndices.',
    whatsInside: [
      'Una traducción completa fácil de entender',
      'Introducciones a las suras (capítulos)',
      'Introducción al estudio del Corán',
      'Biografía del Profeta Muhammad',
      'Preservación del Corán',
      'Milagros científicos del Corán',
      'Profecías del Antiguo y Nuevo Testamento sobre el Profeta Muhammad',
      'Guía breve para la oración',
      'La mujer en el Islam',
      'Preguntas frecuentes sobre el Islam',
    ],
    longDescription: [
      'Esta es la publicación principal del Proyecto Corán. Una traducción al español del Corán fácil de entender, acompañada de introducciones a las suras (capítulos) y apéndices. Ha sido elaborada específicamente para un público no musulmán o principiante; por ello, su estilo es sencillo y directo. Miles de personas (en todo el mundo y de casi todos los países) han solicitado sus ejemplares, y los comentarios han sido extraordinarios.',
      '“Me tomó casi dos años abrazar el Islam porque toda la investigación que hice estaba dispersa en varios libros. Alhamdulillah, con la producción de este hermoso Corán (traducción), todo lo que necesitas está contenido en sus páginas de una manera sencilla, inspiradora e informativa.”',
      '“El Corán (traducción) del Proyecto Corán ha sido una lectura increíble, especialmente los capítulos introductorios que ayudan a comprender el motivo de la revelación.”',
      '“Empecé a leer esta traducción... ¡es brillante! Está escrita en un lenguaje sencillo, pero al mismo tiempo ofrece un contexto histórico del momento en que fue revelado.”',
      '“El Proyecto Corán ha desempeñado un papel muy importante en mi vida, ya que es una de las razones por las que me hice musulmán, al igual que otro miembro de mi familia. Nos resultó fácil de leer porque estaba traducido en un lenguaje claro; los hechos científicos al final del libro realmente ayudaron a fortalecer nuestra fe en el Corán.”',
      '“El libro en sí es excelente. Está bellamente diseñado y sorprendentemente tiene una fragancia agradable. El formato interior es claro, limpio y sencillo. Estoy muy contento con él.”',
      '“Muchas gracias. Pedí un Corán (traducción) hace más de un año y, después de leerlo, me convertí al Islam; antes era cristiana. Estoy muy feliz. Gracias.”',
    ],
    pdfUrl: '/pdfs/El-Coran.pdf',
    pdfs: [],
    kindleUrl: 'https://www.amazon.com',
    cartUrl: 'https://www.quranproject.org/El-Coran-The-Quran-Project-Spanish-Translation-18-p',
  },
  prayer: {
    title: 'The Muslim Prayer Guide',
    badge: 'First Copy FREE',
    dimensions: '14.8 × 21 cm',
    weight: '265 g',
    pages: '122 Pages',
    shortDescription:
      'Easy step-by-step guide to Salah - This book designed for new Muslims and covers everything from Wudu and Prayer times to the words and movements of each prayer—presented in both Arabic and English.',
    longDescription: [
      "This book is the printed companion to the Muslim Prayer App, developed by The Qur'an Project. Designed to guide Muslims through the essentials of Salah, it covers everything from Wudu and prayer times to the words and movements of each prayer—presented in both Arabic and English. Whether you are learning to pray for the first time or looking to deepen your understanding, this book serves as a clear, accessible and authentic reference for daily prayer.",
      'Weblink for App: https://muslimprayerapp.com/',
    ],
    pdfUrl: '/pdfs/PrayerGuide.pdf',
    pdfs: [],
    kindleUrl: 'https://www.amazon.com',
    cartUrl: 'https://www.quranproject.org/The-Muslim-Prayer-Guide-22-p',
  },
  amour: {
    dimensions: '14.8 × 21.0 cm',
    weight: '220 g',
    pages: '160 Pages',
    whatsInside: [
      'Les dimensions spirituelles de la Salah',
      'Repères pour améliorer la qualité de la prière',
      'Chemins pour se rapprocher d’Allah Tout-Puissant',
    ],
    longDescription: [
      'Ce livre met en lumière les dimensions spirituelles de la Salah et constitue une aide précieuse pour celles et ceux qui souhaitent améliorer la qualité de leur prière et se rapprocher d’Allah Tout-Puissant.',
    ],
    pdfUrl: '/pdfs/loveofAllahFrench.pdf',
    pdfs: [],
    kindleUrl: 'https://www.amazon.com',
    cartUrl: 'https://www.quranproject.org/Love-of-Allah---Experience-the-Beauty-of-Salah-4-p',
  },
  kopah: {
    title: 'Kopah (The Quran Project Russian Translation)',
    dimensions: '16.5 × 24 × 5 cm',
    weight: '1.53 kg',
    pages: '948 Pages',
    shortDescription:
      'Флагманская публикация проекта «Коран». Понятный перевод Корана на русский язык, сопровождаемый введениями к сурам (главам) и приложениями.',
    whatsInside: [
      'Понятный полный перевод Корана на русский язык',
      'Введения к сурам (главам)',
      'Введение в изучение Корана',
      'Биография пророка Мухаммада',
      'Сохранение Корана',
      'Научные чудеса Корана',
      'Пророчества о пророке Мухаммаде в Ветхом и Новом Заветах',
      'Краткое руководство по молитве',
      'Женщины в исламе',
      'Часто задаваемые вопросы об исламе',
    ],
    longDescription: [
      'Это флагманская публикация проекта «Коран». Понятный перевод Корана на русский язык, сопровождаемый введениями к сурам (главам) и приложениями. Он был подготовлен специально для немусульман и начинающих, поэтому написан в простом и понятном стиле. Тысячи людей по всему миру (почти из каждой страны) заказали свой экземпляр, и отзывы были потрясающими.',
      'Мне понадобилось почти два года, чтобы принять ислам, потому что все мои исследования были разбросаны по разным книгам. Альхамдулилля, с изданием этого прекрасного Корана (в переводе) всё необходимое собрано на его страницах в простой, вдохновляющей и познавательной форме.',
      'Перевод Корана от проекта Quran Project оказался удивительным чтением, особенно вводные главы, которые помогают понять причины откровений.',
      'Я начал читать этот перевод... это блестяще! Он написан простым английским языком, но при этом даёт контекстное представление об эпохе, когда происходило ниспослание.',
      'Проект Quran Project сыграл большую роль в моей жизни — он стал одной из причин, по которой я принял ислам, а также один из членов моей семьи. Нам было легко читать, так как перевод был на простом английском, а научные факты в конце книги действительно помогли укрепить нашу веру в Коран.',
      'Сама книга была великолепной. Она прекрасно оформлена и, что удивительно, приятно пахнет. Вёрстка внутри чёткая, ясная и несложная. Я очень доволен.',
      'Большое спасибо! Я заказал Коран (в переводе) более года назад, и после прочтения я принял ислам — раньше я был христианином. Я так счастлив. Спасибо!',
    ],
    pdfUrl: '/pdfs/Kopah.pdf',
    pdfs: [],
    kindleUrl: 'https://www.amazon.com',
    cartUrl: 'https://www.quranproject.org/Kopah-The-Quran-Project-Russian-Translation-17-p',
  },
  hajj: {
    dimensions: '12.5 × 19.0 cm',
    weight: '150 g',
    pages: '112 Pages',
    whatsInside: [
      'Step-by-step guide to performing Umrah and Hajj',
      'Clear sequence of rituals to seek the pleasure of Allah',
      'Practical companion for your spiritual journey',
    ],
    longDescription: [
      'A simple guide to performing Umrah and Hajj step-by-step, tailored to help you seek the pleasure of Allah. Embark on your spiritual journey using the Umrah and Hajj Guide from the Quran Project.',
    ],
    pdfUrl: '/pdfs/umrah-and-hajj-guide.pdf',
    pdfs: [],
    kindleUrl: 'https://www.amazon.com',
    cartUrl: 'https://www.quranproject.org/hajj-and-umrah-guide',
  },
  koranen: {
    title: 'KORANEN (The Quran Project Danish Translation)',
    shortDescription:
      'Flagskibspublikationen fra Quran Project. En letforståelig oversættelse af Koranen til dansk, ledsaget af introduktioner til suraerne (kapitlerne) og bilag.',
    whatsInside: [
      'En letforståelig komplet oversættelse af Koranen til dansk',
      'Introduktioner til suraerne (kapitlerne)',
      'Introduktion til studiet af Koranen',
      'Biografi om profeten Muhammad',
      'Bevarelsen af Koranen',
      'Koranens videnskabelige mirakler',
      'Profetier om profeten Muhammad i Det Gamle og Det Nye Testamente',
      'Kort vejledning til bøn',
      'Kvinder i islam',
      'Ofte stillede spørgsmål om islam',
    ],
    longDescription: [
      'Dette er flagskibspublikationen fra Quran Project. En letforståelig oversættelse af Koranen til dansk, ledsaget af introduktioner til suraerne (kapitlerne) og bilag. Den er blevet udarbejdet specielt til ikke-muslimer og begyndere og er derfor skrevet i en enkel og letforståelig stil. Tusindvis af mennesker over hele verden (fra næsten alle lande) har bestilt deres eget eksemplar, og tilbagemeldingerne har været fantastiske.',
      'Det tog mig næsten to år at acceptere islam, fordi al min research var spredt ud over forskellige bøger. Alhamdulillah, med udgivelsen af denne smukke Koran (i oversættelse) er alt det nødvendige samlet på dens sider i en enkel, inspirerende og informativ form.',
      'Koranoversættelsen fra Quran Project viste sig at være en fantastisk læseoplevelse, især de indledende kapitler, som hjælper med at forstå årsagerne til åbenbaringerne.',
    ],
    pdfUrl: '/pdfs/KORANEN.pdf',
    pdfs: [],
    kindleUrl: 'https://www.amazon.com',
    cartUrl: 'https://www.quranproject.org/KORANEN-The-Quran-Project-Danish-Translation-25-p',
  },
  salah: {
    title: 'Love of Allah - Experience the Beauty of Salah',
    badge: 'First Copy FREE',
    dimensions: '14.8 × 21 cm',
    weight: '100 g',
    pages: '49 Pages',
    shortDescription:
      'This book highlights the spiritual dimensions of the Salah and is an excellent aid in helping those who want to increase the quality of their prayer and closeness to Allah Almighty.',
    longDescription: [
      "The Qur'an Project is pleased to present the classic book, 'Love of Allah - Experience the beauty of Salah'. It highlights the spiritual dimensions of the Salah and is an excellent aid in helping those who want to increase the quality of their prayer and closeness to Allah Almighty. \"The sweetness of this life lies in remembering Him, the sweetness of the next life lies in seeing Him! The next time you proceed for prayer, go because you love Him, go because you miss Him and long to be with Him. Feel your heart flutter. Only then, will you be on your way to attaining that inner peace and comfort Salah was prescribed for.\"",
      'Every people have their own method of seeking comfort, relaxation and escape. Some use music, some use exercises like Yoga, and others drugs and alcohol. As for Muslims, we attain the benefits of all of the above and more, from Prayer. We resort to the source of all solutions and the source of all peace and relief - Our Beloved, Our Creator.',
      'Every one of us was created with particular needs; like the need to feel loved, the need to be alone for a while, the need to know that someone special awaits you at home after a long hard day at work, the need to spend time with your children and kiss them to sleep, the need to hear nice words, etc. When these needs go unsatisfied, an imbalance occurs within us that can affect the quality of our entire day. We might become irritable and cranky and not know why. A need within us has not been met that day. Yet we have been created with a need far greater and more critical for our complete well-being than any other…It is the need to worship.',
      'To satisfy this need, people through the ages have worshiped everything under the sun [and including the sun]. They worshiped idols, water, animals, snakes, the sun, the stars and money - exhausting great efforts and wealth to do so. Indeed, this need to worship must be satisfied, but none of the above can satisfy it like worshiping the One True God! And Prayer fulfills that satisfaction.',
      'It was common that when the time for prayer came, the Prophet Muhammad would turn to Bilal [whose duty was to call out the call to prayer] and say, “Relieve us with it, O Bilal.” In other words, make the call, Bilal, for what will lighten our heavy burdens and will soothe and comfort us. For when the Prophet was troubled with a difficult matter or much worry, he would turn to prayer.',
      'When the Prophet was facing his toughest time in Makkah, feeling the deepest sadness, how did God console him and lift his spirits? He raised the Prophet to Him during the most momentous event of all time – al-Israa wal-Mi’raaj! [the night journey to Jerusalem and then to the Heaven] till he reached the closest a man can ever reach in nearness to his Lord! It was on this occasion where God obligated the prayer to be performed five times a day.',
      'When we die, Prayer is the first responsibility we will be judged for, if it is sound [accepted], then all our deeds after it will be sound [accepted] and if it is corrupt, then all our deeds after it will be corrupt. The Prophet Muhammad said, “whoever abandons it [prayer], has disbelieved.”',
      'However, it is not only the Prayer’s obligatory nature that should compel us to tend to it. This would be an incomplete intention. The prayer is an act that brings such a satisfying comfort, a true quenching of that spiritual thirst! Your body maybe on earth, but your soul is floating around The Most Merciful’s Throne! Prayer is God’s greatest gift to us. In it is the peace and true happiness that we all yearn and search for. Every position has a special meaning and a unique significance, so that with every position we move to, we are transported into a new and different scene. These transitions help our minds to stay aware of and internalize the words we utter. These transitions help our hearts to stay alive throughout our Prayer - alive with alternating feelings and emotions before God; those of love, hope, fear, and humility.',
      'Finally remember this: The sweetness of this life lies in remembering Him, the sweetness of the next life lies in seeing Him! When you proceed for prayer, go because you love Him, go because you miss Him and long to be with Him. Feel your heart flutter. Only then, will you be on your way to attaining that inner peace and comfort Prayer was prescribed for.',
    ],
    pdfs: [
      { label: 'English Edition (PDF)', url: '/pdfs/loveofAllah.pdf' },
      { label: 'Spanish Edition (PDF)', url: '/pdfs/loveofAllah-SPANISH VERSION.pdf' },
      { label: 'Turkish Translation (PDF)', url: '/pdfs/loveofAllah-Turkish Translation.pdf' },
      { label: 'Urdu Edition (PDF)', url: '/pdfs/loveofAllah-Urdu.pdf' },
    ],
    pdfUrl: '/pdfs/loveofAllah.pdf',
    kindleUrl: 'https://www.amazon.co.uk/dp/B0GRWK6BY9',
    cartUrl: 'https://www.quranproject.org/Love-of-Allah---Experience-the-Beauty-of-Salah-4-p',
  },
  science: {
    title: 'Scientific Truths and the Quran',
    badge: 'First Copy FREE',
    dimensions: 'Demy (13.8 × 21.6 cm)',
    weight: '250 g',
    pages: '110 Pages',
    shortDescription:
      "In this publication from the Qur'an Project, some of the most significant scientific truths foretold in the Qur'an are analysed.",
    whatsInside: [
      "The 'Big Bang Theory' - Historic Preamble",
      'The Expanding Universe',
      "Early Universe in a state of 'Smoke'",
      'Spacetime - "Papyrus Scroll"',
      'The Orbital Movement of the Sun and the Moon',
      'The Spherical Shape of the Earth',
      'The Lowest Point on Earth',
      "The Qur'an on Mountains",
      "The Qur'an on the Origin of Life in Water",
      "The Qur'an on Seas and Rivers",
      'Light and Levels of Darkness in the Oceans',
      "The Qur'an on Duality in Creation",
      'Chlorophyll - The Green Pigment',
      'The Uniqueness of Fingtips',
      'The Skin - Sensation of Pain',
      'Frontal Lobe of the Brain',
      'Behavioural Patterns of Species are like Humans',
      'Human Embryonic Development',
      "Scientist's Acceptance of the Truths in the Qur'an",
    ],
    longDescription: [
      "The miraculous nature of the Qur'an lies in the knowledge it contains and this is an everlasting, renewable and a living proof.",
      "The Qur'an was given to mankind more than fourteen centuries ago. Recent advancements in various sciences have revealed innumerable facts. None of these discoveries contradict a single verse of the Qur'an. In fact, each time the world makes a breakthrough in unraveling the universe, we increase in certainty that the One who created this universe is the One who revealed the Qur'an.",
      "It is filled with important facts which were revealed at a point in human history when no man could possibly have known them. The Qur'an speaks about the origins of the universe, workings of celestial bodies, stages of embryonic human development, behavioural patterns of species, historical and archaeological truths, etc. The Qur'an contains over 6,000 Ayat [verses] with over 70,000 words, yet it is a fact that not a single word, phrase, sentence or topic needs to be revised.",
      "It is also the case that a writer usually has knowledge of a specific subject or a few related subjects. For example, one can write about history or economics or philosophy or physics etc. But it is not possible for a human being to write simultaneously on a great variety of different subjects with such in-depth and accurate information. Even a casual reader finds that the Qur'an discusses an array of subjects with the accuracy and precision to make them appear to be the observations of an eye witness expert.",
    ],
    pdfUrl: '/pdfs/Scientifictruths.pdf',
    pdfs: [
      { label: 'English Edition', url: '/pdfs/Scientifictruths.pdf' },
      { label: 'Spanish Edition', url: '/pdfs/Scientifictruths(Spanish).pdf' },
      { label: 'Portuguese Edition', url: '/pdfs/Scientifictruths(Portuguese).pdf' },
    ],
    kindleUrl:
      'https://www.amazon.co.uk/Scientific-Truths-Quran-Project-ebook/dp/B086XJS5X1/ref=sr_1_4?dchild=1&qid=1593132964&refinements=p_27%3AThe+Quran+Project+A.B.+al-Mehri&s=digital-text&sr=1-4&text=The+Quran+Project+A.B.+al-Mehri',
    cartUrl: 'https://www.quranproject.org/Scientific-Truths-and-the-Quran-2-p',
  },
}

const buildBookData = (base, slugKey) => {
  if (!base) return null
  const spec = bookSpecsBySlug[slugKey || base.slug] || {}
  const pdfList = Array.isArray(spec.pdfs) ? spec.pdfs : []
  return {
    ...base,
    title: spec.title || base.title,
    badge: spec.badge ?? base.badge ?? '',
    dimensions: spec.dimensions || '',
    weight: spec.weight || '',
    pages: spec.pages || '',
    shortDescription: spec.shortDescription || base.shortDescription || '',
    audience: spec.audience || [],
    whatsInside: spec.whatsInside || [],
    longDescription: spec.longDescription || [base.shortDescription],
    pdfs: pdfList,
    pdfUrl: pdfList[0]?.url || spec.pdfUrl || '',
    mouPdfUrl: spec.mouPdfUrl || '',
    kindleUrl: spec.kindleUrl || '',
    cartUrl: spec.cartUrl || '',
  }
}

const CART_ROUTE = '/cart'

export default function ProductDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const matchedBase = defaultBooks.find((b) => b.slug === slug) || null
  const initialBook = buildBookData(matchedBase, slug)

  const [book, setBook] = useState(initialBook)
  const [pdfMenuOpen, setPdfMenuOpen] = useState(false)
  const [printNotice, setPrintNotice] = useState('')
  const [mouMenuOpen, setMouMenuOpen] = useState(false)
  const [mouModalOpen, setMouModalOpen] = useState(false)
  const [mouSubmitted, setMouSubmitted] = useState(false)
  const [mouSending, setMouSending] = useState(false)
  const [mouError, setMouError] = useState('')
  const [mouForm, setMouForm] = useState({
    fullName: '',
    organization: '',
    email: '',
    contactNumber: '',
    bookTitle: '',
    mouRequirement: 'MOU PDF',
    quantity: '',
    message: '',
  })

  const dropdownRef = useRef(null)
  const mouDropdownRef = useRef(null)
  const printFrameRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    setPdfMenuOpen(false)
    setPrintNotice('')
    setMouMenuOpen(false)
    setMouModalOpen(false)
    setMouSubmitted(false)
    const localBase = defaultBooks.find((b) => b.slug === slug) || null
    setBook(buildBookData(localBase, slug))

    let active = true
    client
      .fetch(SINGLE_BOOK_QUERY, { slug })
      .then((data) => {
        if (!active || !data) return
        const localBuilt = buildBookData(localBase, slug)
        const mergedPdfs =
          Array.isArray(data.pdfs) && data.pdfs.length > 0
            ? data.pdfs
            : localBuilt?.pdfs || []
        setBook({
          id: data._id || localBuilt?.id,
          slug: data.slug || slug,
          title: data.title || localBuilt?.title,
          format: data.format || localBuilt?.format || 'BOOK',
          language: data.language || localBuilt?.language || 'English',
          badge: data.badge ?? localBuilt?.badge ?? '',
          dimensions: data.dimensions || localBuilt?.dimensions || '',
          weight: data.weight || localBuilt?.weight || '',
          pages: data.pages || localBuilt?.pages || '',
          shortDescription:
            data.shortDescription || localBuilt?.shortDescription || '',
          audience:
            Array.isArray(data.audience) && data.audience.length > 0
              ? data.audience
              : localBuilt?.audience || [],
          whatsInside:
            Array.isArray(data.whatsInside) && data.whatsInside.length > 0
              ? data.whatsInside
              : localBuilt?.whatsInside || [],
          longDescription:
            Array.isArray(data.longDescription) && data.longDescription.length > 0
              ? data.longDescription
              : typeof data.longDescription === 'string'
                ? [data.longDescription]
                : localBuilt?.longDescription || [],
          pdfs: mergedPdfs,
          pdfUrl: data.pdfUrl || mergedPdfs[0]?.url || localBuilt?.pdfUrl || '',
          mouPdfUrl: data.mouPdfUrl || localBuilt?.mouPdfUrl || '',
          kindleUrl: data.kindleUrl || localBuilt?.kindleUrl || '',
          cartUrl: data.cartUrl || localBuilt?.cartUrl || '',
          image: getSanityImg(data.image, localBuilt?.image || ''),
        })
      })
      .catch((err) => console.error('SANITY SINGLE BOOK ERROR:', err))

    return () => {
      active = false
    }
  }, [slug])

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setPdfMenuOpen(false)
      }
      if (mouDropdownRef.current && !mouDropdownRef.current.contains(e.target)) {
        setMouMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  if (!book) {
    return (
      <main className="pdp-wrapper">
        <div className="pdp-empty">
          <h1>Publication Not Found</h1>
          <p>The edition you requested could not be located.</p>
          <Link to="/products" className="pdp-btn-primary">
            Return to Catalogue
          </Link>
        </div>
      </main>
    )
  }

  const hasSpecs = Boolean(book.dimensions || book.weight || book.pages)
  const primaryPdfUrl = (book.pdfs && book.pdfs[0]?.url) || book.pdfUrl || ''
  const mouPdfUrl = book.mouPdfUrl || '/pdfs/MOU-Agreement.pdf'

  const handleAddToCart = () => {
    const targetUrl = book.cartUrl || CART_ROUTE
    const itemPayload = {
      id: book.id || book.slug,
      slug: book.slug,
      title: book.title,
      format: book.format,
      language: book.language,
      image: book.image,
      quantity: 1,
    }

    if (/^https?:\/\//i.test(targetUrl)) {
      window.open(targetUrl, '_blank', 'noopener,noreferrer')
      return
    }

    navigate(targetUrl, { state: { item: itemPayload } })
  }

  const handlePrintPdf = (url = primaryPdfUrl) => {
    if (!url) {
      setPrintNotice('No PDF file is attached to this edition yet.')
      return
    }

    setPrintNotice('')

    const iframe = printFrameRef.current
    if (!iframe) {
      window.open(url, '_blank', 'noopener,noreferrer')
      return
    }

    const triggerFramePrint = () => {
      try {
        const win = iframe.contentWindow
        if (!win) {
          window.open(url, '_blank', 'noopener,noreferrer')
          return
        }
        win.focus()
        win.print()
      } catch {
        window.open(url, '_blank', 'noopener,noreferrer')
        setPrintNotice(
          'Opened PDF in a new tab—use your browser print dialog (Ctrl/Cmd + P) to print.'
        )
      }
    }

    iframe.onload = () => {
      setTimeout(triggerFramePrint, 250)
    }

    iframe.src = url
  }

  const openMouInquiryModal = () => {
  setMouMenuOpen(false)
  setMouSubmitted(false)
  setMouError('')
  setMouForm((prev) => ({
    ...prev,
    bookTitle: book.title || '',
  }))
  setMouModalOpen(true)
}

const handleMouFieldChange = (e) => {
  const { name, value } = e.target
  setMouForm((prev) => ({ ...prev, [name]: value }))
}

const handleMouSubmit = async (e) => {
  e.preventDefault()
  setMouSending(true)
  setMouError('')

  try {
    const endpoint = import.meta.env.VITE_MAIL_ENDPOINT || '/api/send-mail.php'
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        formType: 'mou',
        ...mouForm,
      }),
    })

    const data = await res.json().catch(() => ({}))
    if (!res.ok || !data.ok) {
      throw new Error(data.error || 'Failed to send MOU inquiry.')
    }

    setMouSubmitted(true)
  } catch (err) {
    setMouError(err.message || 'Something went wrong. Please try again.')
  } finally {
    setMouSending(false)
  }
}

  return (
    <main className="pdp-wrapper">
      <div className="pdp-container">
        {/* Top Breadcrumb Bar */}
        <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
          <Link to="/products" className="pdp-back-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M19 12H5" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            <span>Back to Publications</span>
          </Link>
          <span className="pdp-crumb-sep">/</span>
          <span className="pdp-crumb-current">{book.title}</span>
        </nav>

        {/* HERO PRODUCT STAGE */}
        <section className="pdp-hero">
          {/* Left: Studio Book Stage */}
          <div className="pdp-stage-col">
            <div className="pdp-stage-card">
              {book.badge && <span className="pdp-ribbon">{book.badge}</span>}
              <img src={book.image} alt={book.title} className="pdp-stage-img" />
            </div>
          </div>

          {/* Right: Editorial Title, Specs Table & Digital Actions */}
          <div className="pdp-details-col">
            <div className="pdp-kicker">
              <span>{book.format}</span>
              <span className="pdp-dot">&bull;</span>
              <span>{book.language} Edition</span>
            </div>

            <h1 className="pdp-title">{book.title}</h1>
            {book.shortDescription && (
              <p className="pdp-summary">{book.shortDescription}</p>
            )}

            {/* Clean Architectural Specs Grid (only renders specs that exist) */}
            {hasSpecs && (
              <div className="pdp-specs-grid">
                {book.dimensions && (
                  <div className="pdp-spec-item">
                    <span className="pdp-spec-key">Dimensions</span>
                    <span className="pdp-spec-val">{book.dimensions}</span>
                  </div>
                )}
                {book.weight && (
                  <div className="pdp-spec-item">
                    <span className="pdp-spec-key">Weight</span>
                    <span className="pdp-spec-val">{book.weight}</span>
                  </div>
                )}
                {book.pages && (
                  <div className="pdp-spec-item">
                    <span className="pdp-spec-key">Extent</span>
                    <span className="pdp-spec-val">{book.pages}</span>
                  </div>
                )}
                <div className="pdp-spec-item">
                  <span className="pdp-spec-key">Language</span>
                  <span className="pdp-spec-val">{book.language}</span>
                </div>
              </div>
            )}

            {/* Two-Button Action Bar: Add to Cart + PDF, Kindle & Print Dropdown */}
            <div className="pdp-actions">
              <button
                type="button"
                onClick={handleAddToCart}
                className="pdp-cart-btn"
              >
                <img src={cartIconImg} alt="" className="pdp-btn-img" />
                <span>Add to Cart</span>
              </button>

              <div className="pdp-pdf-group" ref={dropdownRef}>
                <button
                  type="button"
                  className="pdp-options-btn"
                  onClick={() => setPdfMenuOpen((prev) => !prev)}
                  aria-expanded={pdfMenuOpen}
                  aria-haspopup="menu"
                >
                  <img src={pdfIconImg} alt="" className="pdp-btn-img" />
                  <span>PDF, Kindle &amp; Print</span>
                  <svg
                    className={`pdp-caret ${pdfMenuOpen ? 'is-rotated' : ''}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                {pdfMenuOpen && (
                  <div className="pdp-popover" role="menu">
                    {book.pdfs && book.pdfs.length > 0 ? (
                      book.pdfs.map((item, idx) => (
                        <div key={idx} className="pdp-popover-item">
                          <a
                            href={item.url}
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setPdfMenuOpen(false)}
                          >
                            <span className="pdp-popover-row">
                              <img src={pdfIconImg} alt="" className="pdp-btn-img" />
                              <span>{item.label}</span>
                            </span>
                            <small>Download / Open PDF</small>
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              setPdfMenuOpen(false)
                              handlePrintPdf(item.url)
                            }}
                          >
                            <img src={printIconImg} alt="" className="pdp-popover-mini-img" />
                            <span>Print</span>
                          </button>
                        </div>
                      ))
                    ) : (
                      primaryPdfUrl && (
                        <>
                          <div className="pdp-popover-item">
                            <a
                              href={primaryPdfUrl}
                              download
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setPdfMenuOpen(false)}
                            >
                              <span className="pdp-popover-row">
                                <img src={pdfIconImg} alt="" className="pdp-btn-img" />
                                <span>Save PDF File</span>
                              </span>
                              <small>Direct Download</small>
                            </a>
                            <button
                              type="button"
                              disabled={!primaryPdfUrl}
                              onClick={() => {
                                setPdfMenuOpen(false)
                                handlePrintPdf(primaryPdfUrl)
                              }}
                            >
                              <img src={printIconImg} alt="" className="pdp-popover-mini-img" />
                              <span>Print</span>
                            </button>
                          </div>
                          <a
                            href={primaryPdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setPdfMenuOpen(false)}
                          >
                            <span>Open in Reader</span>
                            <small>New Tab</small>
                          </a>
                        </>
                      )
                    )}

                    {book.kindleUrl && (
                      <a
                        href={book.kindleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setPdfMenuOpen(false)}
                      >
                        <span className="pdp-popover-row">
                          <img src={kindleIconImg} alt="" className="pdp-btn-img" />
                          <span>Read on Kindle</span>
                        </span>
                        <small>Amazon Kindle</small>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Separate MOU Details Control & Dropdown */}
<div className="pdp-mou-bar">
  <div className="pdp-mou-group" ref={mouDropdownRef}>
    <button
      type="button"
      className="pdp-mou-btn"
      onClick={() => setMouMenuOpen((prev) => !prev)}
      aria-expanded={mouMenuOpen}
      aria-haspopup="menu"
    >
      <span>MOU Details</span>
      <svg
        className={`pdp-caret ${mouMenuOpen ? 'is-rotated' : ''}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>

    {mouMenuOpen && (
      <div className="pdp-popover pdp-mou-popover" role="menu">
        <a
          href={mouPdfUrl}
          download
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMouMenuOpen(false)}
        >
          <span>MOU PDF</span>
          <small>Download MOU document</small>
        </a>

        <button
          type="button"
          className="pdp-mou-menu-btn"
          onClick={openMouInquiryModal}
        >
          <span>MOU Inquiry</span>
          <small>Submit institutional &amp; book request</small>
        </button>
      </div>
    )}
  </div>
</div>

{printNotice && (
  <p className="pdp-print-notice" role="status">
    {printNotice}
  </p>
)}

<iframe
  ref={printFrameRef}
  title="Book PDF Print Frame"
  style={{ display: 'none' }}
/>
          </div>
        </section>

        {/* LOWER EDITORIAL CONTENT: AUDIENCE + WHAT'S INSIDE + OVERVIEW DESCRIPTION */}
        <section className="pdp-editorial-grid">
          <div className="pdp-editorial-stack">
            {book.audience && book.audience.length > 0 && (
              <div className="pdp-editorial-block">
                <span className="pdp-section-eyebrow">Audience</span>
                <h2 className="pdp-section-heading">Who Is This Book For?</h2>
                <ul className="pdp-audience-list">
                  {book.audience.map((item, idx) => (
                    <li key={idx}>
                      <span className="pdp-check-mark" aria-hidden="true">&#10003;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {book.whatsInside && book.whatsInside.length > 0 && (
              <div className="pdp-editorial-block">
                <span className="pdp-section-eyebrow">Contents</span>
                <h2 className="pdp-section-heading">What&rsquo;s Inside</h2>
                <ol className="pdp-chapter-list">
                  {book.whatsInside.map((item, idx) => (
                    <li key={idx}>
                      <span className="pdp-chapter-num">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="pdp-chapter-text">{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          {book.longDescription && book.longDescription.length > 0 && (
            <div className="pdp-editorial-block">
              <span className="pdp-section-eyebrow">Overview</span>
              <h2 className="pdp-section-heading">About This Edition</h2>
              <div className="pdp-prose">
                {book.longDescription.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* MOU Inquiry Modal */}
      {mouModalOpen && (
        <div
          className="pdp-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mou-modal-title"
          onClick={() => setMouModalOpen(false)}
        >
          <div className="pdp-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="pdp-modal-header">
              <div>
                <span className="pdp-section-eyebrow">Memorandum of Understanding</span>
                <h2 id="mou-modal-title" className="pdp-modal-title">
                  MOU Inquiry Form
                </h2>
              </div>
              <button
                type="button"
                className="pdp-modal-close"
                aria-label="Close MOU inquiry form"
                onClick={() => setMouModalOpen(false)}
              >
                &times;
              </button>
            </div>

            {mouSubmitted ? (
              <div className="pdp-modal-success">
                <p>
                  Thank you, <strong>{mouForm.fullName || 'Partner'}</strong>. Your MOU
                  inquiry for <strong>{mouForm.bookTitle}</strong> has been recorded.
                </p>
                <button
                  type="button"
                  className="pdp-mou-submit-btn"
                  onClick={() => setMouModalOpen(false)}
                >
                  Done
                </button>
              </div>
            ) : (
              <form className="pdp-mou-form" onSubmit={handleMouSubmit}>
                <div className="pdp-form-field">
                  <label htmlFor="mou-full-name">Full Name *</label>
                  <input
                    id="mou-full-name"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={mouForm.fullName}
                    onChange={handleMouFieldChange}
                  />
                </div>

                <div className="pdp-form-field">
                  <label htmlFor="mou-organization">Organization / Institution Name *</label>
                  <input
                    id="mou-organization"
                    name="organization"
                    type="text"
                    required
                    placeholder="School, mosque, university, or organisation name"
                    value={mouForm.organization}
                    onChange={handleMouFieldChange}
                  />
                </div>

                <div className="pdp-form-row">
                  <div className="pdp-form-field">
                    <label htmlFor="mou-email">Email Address *</label>
                    <input
                      id="mou-email"
                      name="email"
                      type="email"
                      required
                      placeholder="name@institution.org"
                      value={mouForm.email}
                      onChange={handleMouFieldChange}
                    />
                  </div>

                  <div className="pdp-form-field">
                    <label htmlFor="mou-contact-number">Contact Number *</label>
                    <input
                      id="mou-contact-number"
                      name="contactNumber"
                      type="tel"
                      required
                      placeholder="+44 / +92 ..."
                      value={mouForm.contactNumber}
                      onChange={handleMouFieldChange}
                    />
                  </div>
                </div>

                <div className="pdp-form-field">
                  <label htmlFor="mou-book-title">Book Title</label>
                  <input
                    id="mou-book-title"
                    name="bookTitle"
                    type="text"
                    value={mouForm.bookTitle}
                    readOnly
                  />
                </div>

                <div className="pdp-form-row">
                  <div className="pdp-form-field">
                    <label htmlFor="mou-requirement">MOU Requirements *</label>
                    <select
                      id="mou-requirement"
                      name="mouRequirement"
                      required
                      value={mouForm.mouRequirement}
                      onChange={handleMouFieldChange}
                    >
                      <option value="MOU PDF">MOU PDF</option>
                      <option value="Printed MOU">Printed MOU</option>
                      <option value="MOU Pages">MOU Pages</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="pdp-form-field">
                    <label htmlFor="mou-quantity">Required Quantity *</label>
                    <input
                      id="mou-quantity"
                      name="quantity"
                      type="number"
                      min="1"
                      required
                      placeholder="e.g. 50, 100, 500 books"
                      value={mouForm.quantity}
                      onChange={handleMouFieldChange}
                    />
                  </div>
                </div>

                <div className="pdp-form-field">
                  <label htmlFor="mou-message">Additional Message / Requirements</label>
                  <textarea
                    id="mou-message"
                    name="message"
                    rows="4"
                    placeholder="Estimated quantities, editions/languages needed, delivery timeline, or partnership notes..."
                    value={mouForm.message}
                    onChange={handleMouFieldChange}
                  />
                </div>

                {mouError && (
                  <p className="pdp-print-notice" role="alert">
                    {mouError}
                  </p>
                )}

                <div className="pdp-modal-actions">
                  <button
                    type="button"
                    className="pdp-modal-cancel"
                    onClick={() => setMouModalOpen(false)}
                    disabled={mouSending}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="pdp-mou-submit-btn"
                    disabled={mouSending}
                  >
                    {mouSending ? 'Sending...' : 'Submit Inquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  )
}