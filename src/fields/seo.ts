import type { Field } from 'payload'

export const seoGroup: Field = {
  name: 'seo',
  label: 'سئو (SEO)',
  type: 'group',
  fields: [
    {
      name: 'metaTitle',
      label: 'عنوان سئو (Title)',
      type: 'text',
      localized: true,
      maxLength: 70,
      admin: { description: 'ایده‌آل: ۵۰ تا ۶۰ کاراکتر. کلمهٔ کلیدی اصلی در ابتدا.' },
    },
    {
      name: 'metaDescription',
      label: 'توضیحات متا (Description)',
      type: 'textarea',
      localized: true,
      maxLength: 170,
      admin: { description: 'ایده‌آل: ۱۲۰ تا ۱۶۰ کاراکتر، همراه با دعوت به اقدام.' },
    },
    { name: 'ogImage', label: 'تصویر اشتراک‌گذاری (OG)', type: 'upload', relationTo: 'media', admin: { description: '۱۲۰۰×۶۳۰ پیکسل' } },
    { name: 'noindex', label: 'ایندکس نشود (noindex)', type: 'checkbox', defaultValue: false },
  ],
}
