import type { GlobalConfig } from 'payload'
import { seoGroup } from '../fields/seo'

const t = (name: string, label: string, extra: object = {}) =>
  ({ name, label, type: 'text', localized: true, ...extra }) as const

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'صفحهٔ اصلی',
  access: { read: () => true },
  fields: [
    {
      name: 'hero',
      label: 'بخش اول (Hero)',
      type: 'group',
      fields: [
        t('tag', 'برچسب بالای عنوان'),
        t('title', 'عنوان اصلی (H1)', { required: true }),
        { name: 'description', label: 'توضیح کوتاه', type: 'textarea', localized: true },
        { name: 'steps', label: 'مراحل (طراحی قالب، تولید، ...)', type: 'array', fields: [t('text', 'متن', { required: true })] },
        t('primaryButton', 'دکمهٔ اول'),
        t('secondaryButton', 'دکمهٔ واتساپ'),
        { name: 'backgroundImage', label: 'تصویر پس‌زمینه (اختیاری)', type: 'upload', relationTo: 'media' },
      ],
    },
    { name: 'marquee', label: 'نوار متحرک', type: 'array', fields: [t('text', 'کلمه', { required: true })] },
    {
      name: 'about',
      label: 'دربارهٔ ما',
      type: 'group',
      fields: [
        t('heading', 'عنوان'),
        { name: 'text', label: 'متن (با **دو ستاره** کلمه پررنگ می‌شود)', type: 'textarea', localized: true },
        { name: 'image', label: 'تصویر', type: 'upload', relationTo: 'media' },
        {
          name: 'items',
          label: 'کارت‌ها',
          type: 'array',
          fields: [
            t('label', 'برچسب کارت'),
            t('title', 'عنوان', { required: true }),
            { name: 'body', label: 'توضیح', type: 'textarea', localized: true },
            { name: 'chips', label: 'چیپ‌ها', type: 'array', fields: [t('text', 'متن', { required: true })] },
            { name: 'showWhatsappButton', label: 'دکمهٔ واتساپ نمایش داده شود', type: 'checkbox', defaultValue: false },
            t('buttonText', 'متن دکمه'),
          ],
        },
      ],
    },
    { name: 'productsSection', label: 'سرتیتر بخش محصولات', type: 'group', fields: [t('heading', 'عنوان'), t('subheading', 'زیرعنوان')] },
    { name: 'cta', label: 'بخش سفارش', type: 'group', fields: [t('heading', 'عنوان'), t('text', 'متن'), t('button', 'متن دکمه')] },
    seoGroup,
  ],
}
