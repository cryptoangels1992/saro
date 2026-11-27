import type { Metadata } from 'next'
import type { Lang } from './cms'

export function buildMetadata(o: {
  lang: Lang; path: string; base: string; title?: string; description?: string
  image?: string | null; noindex?: boolean; siteName?: string
}): Metadata {
  const url = `${o.base}/${o.lang}${o.path}`
  return {
    metadataBase: new URL(o.base),
    title: o.title,
    description: o.description,
    alternates: {
      canonical: url,
      languages: { fa: `${o.base}/fa${o.path}`, en: `${o.base}/en${o.path}`, 'x-default': `${o.base}/fa${o.path}` },
    },
    openGraph: {
      title: o.title, description: o.description, url, siteName: o.siteName, type: 'website',
      locale: o.lang === 'fa' ? 'fa_IR' : 'en_US',
      images: o.image ? [{ url: o.image }] : undefined,
    },
    twitter: { card: o.image ? 'summary_large_image' : 'summary', title: o.title, description: o.description },
    robots: o.noindex ? { index: false, follow: false } : undefined,
    icons: { icon: '/logo.png' },
  }
}
