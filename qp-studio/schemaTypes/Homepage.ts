
import {defineType, defineField, defineArrayMember} from 'sanity'

export const homepage = defineType({
  name: 'homepage',
  title: 'Homepage',
  type: 'document',

  groups: [
    {name: 'hero', title: 'Hero Section'},
    {name: 'ribbon', title: 'Highlights Slider'},
    {name: 'inside', title: 'Inside the Edition'},
    {name: 'portfolio', title: 'Books Portfolio'},
    {name: 'books', title: 'Featured Books'},
    {name: 'apps', title: 'Featured Apps'},
    {name: 'digital', title: 'PDF & Kindle'},
    {name: 'counters', title: 'Statistics'},
    {name: 'closing', title: 'Closing Banner'},
  ],

  fields: [
    // HERO SECTION
    defineField({
      name: 'heroEyebrow',
      title: 'Small Heading',
      type: 'string',
      group: 'hero',
    }),
    defineField({
      name: 'heroTitle',
      title: 'Main Heading',
      type: 'string',
      group: 'hero',
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Heading Highlight',
      type: 'string',
      group: 'hero',
    }),
    defineField({
      name: 'heroDescription',
      title: 'Description',
      type: 'text',
      group: 'hero',
    }),
    defineField({
      name: 'heroBookImage',
      title: 'Main Book Image',
      type: 'image',
      options: {hotspot: true},
      group: 'hero',
    }),
    defineField({
      name: 'heroButtons',
      title: 'Button Labels',
      type: 'array',
      group: 'hero',
      of: [defineArrayMember({
        type: 'object',
        fields: [
          defineField({name: 'label', type: 'string', title: 'Button Text'}),
        ],
      })],
    }),
    defineField({
      name: 'heroMeta',
      title: 'Edition Information',
      type: 'array',
      group: 'hero',
      of: [defineArrayMember({
        type: 'object',
        fields: [
          defineField({name: 'title', type: 'string', title: 'Title'}),
          defineField({name: 'detail', type: 'string', title: 'Detail'}),
        ],
      })],
    }),

    // HIGHLIGHTS SLIDER
    defineField({
      name: 'ribbonItems',
      title: 'Slider Text Items',
      type: 'array',
      group: 'ribbon',
      of: [defineArrayMember({type: 'string'})],
    }),

    // INSIDE THE EDITION
    defineField({
      name: 'insideEyebrow',
      title: 'Small Heading',
      type: 'string',
      group: 'inside',
    }),
    defineField({
      name: 'insideTitle',
      title: 'Main Heading',
      type: 'string',
      group: 'inside',
    }),
    defineField({
      name: 'insideSubtitle',
      title: 'Heading Highlight',
      type: 'string',
      group: 'inside',
    }),
    defineField({
      name: 'highlights',
      title: 'Feature Cards',
      type: 'array',
      group: 'inside',
      of: [defineArrayMember({
        type: 'object',
        fields: [
          defineField({name: 'number', type: 'string', title: 'Number'}),
          defineField({name: 'title', type: 'string', title: 'Title'}),
          defineField({name: 'description', type: 'text', title: 'Description'}),
        ],
      })],
    }),
    defineField({
      name: 'insideBadge',
      title: 'Book Image Badge',
      type: 'string',
      group: 'inside',
    }),
    defineField({
      name: 'insideBookImage',
      title: 'Book Image',
      type: 'image',
      options: {hotspot: true},
      group: 'inside',
    }),
    defineField({
      name: 'insideCaption',
      title: 'Image Caption',
      type: 'text',
      group: 'inside',
    }),

    // BOOKS PORTFOLIO
    defineField({
      name: 'portfolioBadge',
      title: 'Section Badge',
      type: 'string',
      group: 'portfolio',
    }),
    defineField({
      name: 'portfolioTitle',
      title: 'Main Heading',
      type: 'string',
      group: 'portfolio',
    }),
    defineField({
      name: 'portfolioSubtitle',
      title: 'Description',
      type: 'text',
      group: 'portfolio',
    }),
    defineField({
      name: 'portfolioImage',
      title: 'Showcase Image',
      type: 'image',
      options: {hotspot: true},
      group: 'portfolio',
    }),
    defineField({
      name: 'portfolioPillars',
      title: 'Feature Cards',
      type: 'array',
      group: 'portfolio',
      of: [defineArrayMember({
        type: 'object',
        fields: [
          defineField({name: 'title', type: 'string', title: 'Title'}),
          defineField({name: 'description', type: 'text', title: 'Description'}),
          defineField({name: 'callout', type: 'string', title: 'Short Highlight'}),
        ],
      })],
    }),

    // FEATURED BOOKS
    defineField({
      name: 'booksEyebrow',
      title: 'Small Heading',
      type: 'string',
      group: 'books',
    }),
    defineField({
      name: 'booksTitle',
      title: 'Section Heading',
      type: 'string',
      group: 'books',
    }),
    defineField({
      name: 'booksLinkLabel',
      title: 'View All Button Text',
      type: 'string',
      group: 'books',
    }),
    defineField({
      name: 'showcaseBooks',
      title: 'Books',
      type: 'array',
      group: 'books',
      of: [defineArrayMember({
        type: 'object',
        fields: [
          defineField({name: 'title', type: 'string', title: 'Book Title'}),
          defineField({
            name: 'image',
            type: 'image',
            title: 'Book Cover',
            options: {hotspot: true},
          }),
          defineField({name: 'badge', type: 'string', title: 'Badge'}),
        ],
      })],
    }),

    // FEATURED APPS
    defineField({
      name: 'appsEyebrow',
      title: 'Small Heading',
      type: 'string',
      group: 'apps',
    }),
    defineField({
      name: 'appsTitle',
      title: 'Section Heading',
      type: 'string',
      group: 'apps',
    }),
    defineField({
      name: 'featuredApps',
      title: 'Apps',
      type: 'array',
      group: 'apps',
      of: [defineArrayMember({
        type: 'object',
        fields: [
          defineField({name: 'name', type: 'string', title: 'App Name'}),
          defineField({name: 'platform', type: 'string', title: 'Platform'}),
          defineField({name: 'description', type: 'text', title: 'Description'}),
          defineField({
            name: 'image',
            type: 'image',
            title: 'App Image',
            options: {hotspot: true},
          }),
        ],
      })],
    }),

    // PDF & KINDLE
    defineField({
      name: 'digitalEyebrow',
      title: 'Small Heading',
      type: 'string',
      group: 'digital',
    }),
    defineField({
      name: 'digitalTitle',
      title: 'Section Heading',
      type: 'string',
      group: 'digital',
    }),
    defineField({
      name: 'digitalFormats',
      title: 'Digital Formats',
      type: 'array',
      group: 'digital',
      of: [defineArrayMember({
        type: 'object',
        fields: [
          defineField({name: 'title', type: 'string', title: 'Format Title'}),
          defineField({name: 'tag', type: 'string', title: 'Small Label'}),
          defineField({name: 'description', type: 'text', title: 'Description'}),
          defineField({
            name: 'specifications',
            type: 'array',
            title: 'Features',
            of: [defineArrayMember({type: 'string'})],
          }),
          defineField({
            name: 'icon',
            type: 'image',
            title: 'Format Icon',
          }),
          defineField({name: 'buttonLabel', type: 'string', title: 'Button Text'}),
        ],
      })],
    }),

    // COUNTERS
    defineField({
      name: 'counterStats',
      title: 'Statistics',
      type: 'array',
      group: 'counters',
      of: [defineArrayMember({
        type: 'object',
        fields: [
          defineField({name: 'target', type: 'number', title: 'Number'}),
          defineField({name: 'suffix', type: 'string', title: 'Suffix'}),
          defineField({name: 'label', type: 'string', title: 'Label'}),
          defineField({name: 'detail', type: 'string', title: 'Description'}),
        ],
      })],
    }),

    // CLOSING BANNER
    defineField({
      name: 'closingEyebrow',
      title: 'Small Heading',
      type: 'string',
      group: 'closing',
    }),
    defineField({
      name: 'closingTitle',
      title: 'Main Heading',
      type: 'string',
      group: 'closing',
    }),
    defineField({
      name: 'closingDescription',
      title: 'Description',
      type: 'text',
      group: 'closing',
    }),
    defineField({
      name: 'closingBackground',
      title: 'Background Image',
      type: 'image',
      options: {hotspot: true},
      group: 'closing',
    }),
    defineField({
      name: 'closingImage',
      title: 'Side Image',
      type: 'image',
      options: {hotspot: true},
      group: 'closing',
    }),
  ],
})
