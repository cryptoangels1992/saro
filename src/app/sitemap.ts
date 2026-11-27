import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { siteUrl } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayload({ config })
  const settings: any = await payload.findGlobal({ slug: 'site-settings' })
  const home: any = await payload.findGlobal({ slug: 'home-page', depth: 0 })
  const base = siteUrl(settings)
  const prods = await payload.find({ collection: 'products', limit: 1000, depth: 0, pagination: false })
  const alt = (p: string) => ({ languages: { fa: `${base}/fa${p}`, en: `${base}/en${p}` } })
  const out: MetadataRoute.Sitemap = []
  if (!home?.seo?.noindex)
    for (const l of ['fa', 'en']) out.push({ url: `${base}/${l}`, lastModified: home?.updatedAt, priority: 1, alternates: alt('') })
  for (const p of prods.docs as any[]) {
    if (p.seo?.noindex) continue
    for (const l of ['fa', 'en'])
      out.push({ url: `${base}/${l}/products/${p.slug}`, lastModified: p.updatedAt, priority: 0.8, alternates: alt(`/products/${p.slug}`) })
  }
  return out
}
