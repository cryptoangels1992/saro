import type { CollectionConfig } from 'payload'
import { seoGroup } from '../fields/seo'

export const Products: CollectionConfig = {
  slug: 'products',
  labels: { singular: 'محصول', plural: 'محصولات' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'slug', 'order', 'updatedAt'] },
  defaultSort: 'order',
  access: { read: () => true },
  fields: [
    { name: 'name', label: 'نام محصول', type: 'text', localized: true, required: true },
    {
      name: 'slug',
      label: 'اسلاگ (آدرس صفحه)',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { position: 'sidebar', description: 'فقط حروف انگلیسی کوچک، عدد و خط تیره. مثال: 500ml-bottle' },
      validate: (v: unknown) => (typeof v === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v)) || 'فقط a-z، 0-9 و خط تیره',
    },
    { name: 'order', label: 'ترتیب نمایش', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
    { name: 'badge', label: 'برچسب (مثلاً پرفروش)', type: 'text', localized: true, admin: { position: 'sidebar' } },
    { name: 'summary', label: 'خلاصه (زیر عنوان کارت)', type: 'textarea', localized: true, required: true },
    { name: 'description', label: 'توضیحات کامل', type: 'textarea', localized: true },
    { name: 'mainImage', label: 'تصویر اصلی', type: 'upload', relationTo: 'media' },
    {
      name: 'bottleShape',
      label: 'شکل بطری (وقتی عکس ندارد)',
      type: 'select',
      defaultValue: 'b1',
      options: [
        { label: 'بطری گردن‌باریک', value: 'b1' },
        { label: 'بطری دهان‌گشاد', value: 'b2' },
        { label: 'گالن دسته‌دار', value: 'b3' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'accentColor', label: 'رنگ درپوش (hex)', type: 'text', defaultValue: '#E3B53C', admin: { position: 'sidebar' } },
    {
      name: 'gallery',
      label: 'گالری تصاویر',
      type: 'array',
      fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
    },
    {
      name: 'specs',
      label: 'مشخصات فنی',
      type: 'array',
      fields: [
        { name: 'label', label: 'عنوان (مثلاً ظرفیت)', type: 'text', localized: true, required: true },
        { name: 'value', label: 'مقدار', type: 'text', localized: true, required: true },
        { name: 'showOnCard', label: 'در کارت محصول نمایش داده شود', type: 'checkbox', defaultValue: false },
      ],
    },
    {
      name: 'applications',
      label: 'کاربردها',
      type: 'array',
      fields: [{ name: 'text', type: 'text', localized: true, required: true }],
    },
    {
      name: 'features',
      label: 'ویژگی‌ها',
      type: 'array',
      fields: [{ name: 'text', type: 'text', localized: true, required: true }],
    },
    { name: 'whatsappMessage', label: 'متن پیام واتساپ', type: 'text', localized: true },
    seoGroup,
  ],
}
