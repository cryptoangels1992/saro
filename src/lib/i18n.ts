import type { Lang } from './cms'

export const UI = {
  fa: { about: 'درباره ما', products: 'محصولات', order: 'سفارش', orderWa: 'سفارش در واتساپ', back: 'همه محصولات', overview: 'معرفی محصول', features: 'ویژگی‌ها', applications: 'کاربردها', specs: 'مشخصات کامل', more: 'محصولات دیگر', details: 'مشخصات کامل', switchLabel: 'EN', orderMsg: 'سفارش ' },
  en: { about: 'About', products: 'Products', order: 'Order', orderWa: 'Order on WhatsApp', back: 'All products', overview: 'Overview', features: 'Features', applications: 'Applications', specs: 'Full specifications', more: 'Other products', details: 'Full details', switchLabel: 'فارسی', orderMsg: 'Order inquiry: ' },
} satisfies Record<Lang, Record<string, string>>
