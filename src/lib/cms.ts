import { cache } from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'

export type Lang = 'fa' | 'en'
export const LANGS: Lang[] = ['fa', 'en']
export const isLang = (v: string): v is Lang => v === 'fa' || v === 'en'

export const getData = cache(async (lang: Lang) => {
  const payload = await getPayload({ config })
  const locale = lang as any
  const [settings, home, products] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings', locale, depth: 1 }),
    payload.findGlobal({ slug: 'home-page', locale, depth: 1 }),
    payload.find({ collection: 'products', locale, depth: 1, limit: 100, sort: 'order' }),
  ])
  return { settings: settings as any, home: home as any, products: products.docs as any[] }
})

export const getProduct = cache(async (lang: Lang, slug: string) => {
  const payload = await getPayload({ config })
  const res = await payload.find({
    collection: 'products',
    where: { slug: { equals: slug } },
    locale: lang as any,
    depth: 1,
    limit: 1,
  })
  return (res.docs[0] as any) ?? null
})

export const siteUrl = (settings: any) =>
  String(settings?.siteUrl || process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')

export const mediaUrl = (m: any, size?: string): string | null =>
  !m || typeof m !== 'object' ? null : (size && m.sizes?.[size]?.url) || m.url || null

export const waLink = (num?: string, text?: string) =>
  num ? `https://wa.me/${num}${text ? `?text=${encodeURIComponent(text)}` : ''}` : '#'
