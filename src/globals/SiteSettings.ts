import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'تنظیمات سایت',
  access: { read: () => true },
  fields: [
    { name: 'siteName', label: 'نام برند', type: 'text', localized: true, required: true },
    { name: 'siteUrl', label: 'آدرس سایت (برای canonical و sitemap)', type: 'text', admin: { description: 'مثال: https://saropel.com' } },
    { name: 'logo', label: 'لوگو', type: 'upload', relationTo: 'media' },
    {
      name: 'whatsappNumber',
      label: 'شمارهٔ واتساپ',
      type: 'text',
      admin: { description: 'فقط عدد با کد کشور، بدون + و صفر. مثال: 989121234567' },
      validate: (v: unknown) => !v || /^\d{10,15}$/.test(String(v)) || 'فقط عدد (۱۰ تا ۱۵ رقم)',
    },
    { name: 'phone', label: 'تلفن', type: 'text' },
    { name: 'address', label: 'آدرس کارخانه', type: 'text', localized: true },
    { name: 'footerTagline', label: 'متن فوتر', type: 'text', localized: true },
    { name: 'footerRights', label: 'متن کپی‌رایت', type: 'text', localized: true },
  ],
}
