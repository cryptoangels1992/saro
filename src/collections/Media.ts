import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'تصویر', plural: 'تصاویر' },
  access: { read: () => true },
  upload: {
    mimeTypes: ['image/*'],
    imageSizes: [
      { name: 'thumb', width: 400, formatOptions: { format: 'webp' } },
      { name: 'card', width: 800, formatOptions: { format: 'webp' } },
      { name: 'large', width: 1600, formatOptions: { format: 'webp' } },
    ],
    adminThumbnail: 'thumb',
  },
  fields: [
    {
      name: 'alt',
      label: 'متن جایگزین (alt)',
      type: 'text',
      localized: true,
      required: true,
      admin: { description: 'برای سئو و دسترسی‌پذیری. تصویر را کوتاه و دقیق توصیف کنید.' },
    },
  ],
}
