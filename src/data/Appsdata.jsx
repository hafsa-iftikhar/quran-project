import appScreenOne from '../assets/images/screen2withoutbg.webp'
import appScreenTwo from '../assets/images/screen1withoutbg.webp'
import appScreenThree from '../assets/images/screen3withoutbg.webp'

export const APPS_DATA = [
  /********************* page 1: quran project app *********************/
  {
    slug: 'quran-project-app',
    name: "The Qur'an Project App",
    platform: 'iOS, Android & Desktop',
    badge: 'Trusted Qur’an Experience',
    tagline:
      'A thoughtfully designed app that makes engaging with the Qur’an simple, effortless & accessible for everyone & everywhere.',
    subTagline: 'A trusted Qur’an Experience now in your Pocket.',
    heroSummary:
      'The App brings you a trusted translation, meaningful context, & effortless navigation together.',
    image: appScreenOne,
    gallery: [appScreenOne],
    pillars: [
      {
        title: 'Clean, Distraction-Free Reading',
        text: 'A minimal interface designed to support focus, reflection, and ease of use whether you are reading daily or exploring for the first time.',
      },
      {
        title: 'Meet you where YOU are',
        text: 'Whether you’re exploring Islam for the first time or strengthening your connection to the Qur’an, this app is built to meet you where you are.',
      },
      {
        title: 'Built for Global Access',
        text: 'Created with new Muslims, learners, and seekers in mind, making authentic Islamic knowledge accessible anytime, anywhere.',
      },
    ],
    features: [
      "Clear Translation of the Qur'an",
      'Additional Learning - Appendices',
      'Night Mode',
      'Arabic & other languages',
      'Audio',
      'Note Taking',
    ],
    description:
      "The Qur'an Project App is more than a digital book. It's a bridge to understanding. A companion for the curious. A trusted guide for those taking their first steps or deepening their journey. We believe everyone deserves access to clear, reliable resources. No barriers. No gatekeeping.",
    links: {
      apple: 'https://apps.apple.com/gb/app/the-quran-project-app/id525443558',
      google: 'https://play.google.com/store/apps/details?id=com.thequranproject',
      desktop: 'https://app.quranproject.org/quran/dashboard',
    },
  },

  /********************* page 2: umrah & hajj guide app *********************/
  /********************* page 2: umrah & hajj guide app *********************/
  {
    slug: 'umrah-hajj-guide',
    name: 'Umrah & Hajj Guide',
    platform: 'iOS, Android & Desktop',
    badge: '100% Free',
    tagline: 'Seeking the Pleasure of Allah',
    subTagline: 'A comprehensive step-by-step guide for Hajj and Umrah',
    pilgrimageOverview:
      "Umrah and Hajj Guide — A simple guide to performing Umrah and Hajj step-by-step, tailored to help you seek the pleasure of Allah. Embark on your spiritual journey using the 'Umrah and Hajj Guide' – from the Qur'an Project.",
    heroSummary: 'A Trusted Companion for Your Pilgrimage',
    companionIntro:
      'A trusted companion designed to help you perform your pilgrimage correctly, calmly, and with understanding.',
    companionSub: 'Clear guidance. Authentic content.',
    image: appScreenTwo,
    gallery: [appScreenTwo],
    structuredHeading: 'Everything You Need, Structured Clearly',
    structuredItems: [
      {
        title: 'Step by Step Umrah',
        text: 'Clear guidance from Ihram to completion of Umrah and Sa’i. Every action explained simply & correctly.',
      },
      {
        title: 'Step by Step Hajj',
        text: 'Understand the rites of Mina, Arafah, Muzdalifah, stoning, sacrifice, and Tawaf in order.',
      },
      {
        title: 'Authentic Supplications',
        text: 'Duas with clear translation and transliteration support for every pilgrim.',
      },
      {
        title: 'Visiting Madinah',
        text: 'Guidance on etiquette and sending salutations at Masjid an-Nabawi.',
      },
      {
        title: 'Ihram & Practical Guidance',
        text: 'Preparation tips, Miqat reminders, & travel advice for men and women.',
      },
      {
        title: 'Offline Access & Night Mode',
        text: 'Access essential guidance anytime, even without internet.',
      },
    ],
    whyThisApp: {
      eyebrow: 'Why This App',
      title: 'Designed for Clarity. Built on Authentic Guidance.',
      text: 'It brings together essential knowledge in a structured format so you do not need to search through scattered resources',
      pills: [
        'Structured in order of rituals',
        'Focused on authenticity',
        'Designed for clarity and ease',
      ],
    },
    links: {
      apple: 'https://apps.apple.com/gb/app/umrah-hajj-guide/id6759966720',
      google: 'https://play.google.com/store/apps/details?id=com.umrahandhajjguide.thequranproject&_gl=1*1bln5br*_up*MQ..*_ga*MTA5MTU2ODUxMi4xNzc2Njg0NTcz*_ga_6VGGZHMLM2*czE3NzY2ODQ1NzMkbzEkZzAkdDE3NzY2ODQ1NzMkajYwJGwwJGgw',
      desktop: 'https://umrahhajjguide.org/',
    },
  },
  
  /********************* page 3: muslim prayer app *********************/
  {
    slug: 'muslim-prayer-app',
    name: 'Muslim Prayer App',
    platform: 'www.muslimprayerapp.com • Android & iOS',
    badge: 'New Muslim Friendly',
    tagline:
      'Muslim Prayer App is designed for new Muslims to be able to pray. Easy to use and very simple to follow. Available online at www.muslimprayerapp.com, on Android and iOS devices.',
    image: appScreenThree,
    gallery: [appScreenThree],
    description:
      'Muslim Prayer App is designed for new Muslims to be able to pray. Easy to use and very simple to follow. Available online at www.muslimprayerapp.com, on Android and iOS devices.',
    howItWorks:
      'Simply select which prayer you would like to pray and follow the steps inorder to complete the specified prayer.',
    features: [
      ' Qiblah Finder',
      ' Audio',
      ' Wudu Steps',
      ' All 5 Prayer',
      ' Read More - Spiritual dimension for every step taken from "Love of Allah: Experience the Beauty of Salah" book',
    ],
    links: {
      apple: 'https://apps.apple.com/pk/app/muslim-prayer-app/id1620703031',
      google: 'https://play.google.com/store/apps/details?id=com.muslimprayerapp.quranproject',
    },
  },
]