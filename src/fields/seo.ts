import type { Field } from 'payload'

// Reusable SEO field group (see Doc/SEO.md). Falls back to title/description
// at render time when these are left blank.
export const seoField: Field = {
  name: 'seo',
  type: 'group',
  label: 'SEO',
  admin: {
    position: 'sidebar',
  },
  fields: [
    {
      name: 'metaTitle',
      type: 'text',
      localized: true,
      admin: { description: 'Optional. Blank = the title is used. Aim for ~60 characters.' },
    },
    {
      name: 'metaDescription',
      type: 'textarea',
      localized: true,
      admin: { description: 'Optional. Blank = the description is used, if there is one. Aim for ~155 characters.' },
    },
    {
      name: 'ogImage',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional share image. Blank = the first product image is used.' },
    },
  ],
}
