import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getData, getProduct, isLang, mediaUrl, siteUrl, waLink } from '@/lib/cms'
import { buildMetadata } from '@/lib/seo'
import { UI } from '@/lib/i18n'
import Nav from '@/components/Nav'
import { Bottle, JsonLd } from '@/components/Bits'

export const dynamic = 'force-dynamic'
type Props = { params: Promise<{ lang: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params
  if (!isLang(lang)) return {}
  const [{ settings }, p] = await Promise.all([getData(lang), getProduct(lang, slug)])
  if (!p) return {}
  return buildMetadata({
    lang, path: `/products/${slug}`, base: siteUrl(settings), siteName: settings.siteName,
    title: p.seo?.metaTitle || p.name,
    description: p.seo?.metaDescription || p.summary,
    image: mediaUrl(p.seo?.ogImage, 'large') || mediaUrl(p.mainImage, 'large'),
    noindex: p.seo?.noindex,
  })
}

export default async function ProductPage({ params }: Props) {
  const { lang, slug } = await params
  if (!isLang(lang)) notFound()
  const t = UI[lang]
  const [{ settings, products }, p] = await Promise.all([getData(lang), getProduct(lang, slug)])
  if (!p) notFound()
  const base = siteUrl(settings)
  const logo = mediaUrl(settings.logo, 'card') || '/logo.png'
  const wa = waLink(settings.whatsappNumber, p.whatsappMessage || t.orderMsg + p.name)
  const img = mediaUrl(p.mainImage, 'large')
  const others = products.filter((x: any) => x.slug !== slug)
  const paras = String(p.description || '').split('\n').filter(Boolean)

  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.summary,
        image: img ? `${base}${img}` : undefined, brand: { '@type': 'Brand', name: settings.siteName },
        additionalProperty: (p.specs || []).map((s: any) => ({ '@type': 'PropertyValue', name: s.label, value: s.value })),
      }} />
      <main>
        <header className="top mini">
          <div className="bg" aria-hidden="true" />
          <Nav lang={lang} logo={logo} wa={waLink(settings.whatsappNumber)} altHref={`/${lang === 'fa' ? 'en' : 'fa'}/products/${slug}`} />
          <div className="mh">
            <div>
              <Link className="back" href={`/${lang}#products`}><span aria-hidden="true">{lang === 'fa' ? '→' : '←'}</span>{t.back}</Link>
              <h1>{p.name}</h1>
              <p>{p.summary}</p>
              <div className="bt"><a className="btn" href={wa} target="_blank" rel="noopener noreferrer">{t.orderWa}</a></div>
            </div>
            <div className="show">
              {img ? <img src={img} alt={p.mainImage?.alt || p.name} />
                   : <Bottle shape={p.bottleShape} color={p.accentColor} big />}
            </div>
          </div>
        </header>

        <section className="w pd">
          <div className="ov">
            <h2>{t.overview}</h2>
            {paras.map((x, i) => <p key={i}>{x}</p>)}
            {p.features?.length > 0 && <><h3>{t.features}</h3><ul>{p.features.map((f: any, i: number) => <li key={i}>{f.text}</li>)}</ul></>}
            {p.applications?.length > 0 && <><h3>{t.applications}</h3><div className="chips">{p.applications.map((a: any, i: number) => <span key={i}>{a.text}</span>)}</div></>}
            {p.gallery?.length > 0 && (
              <><h3>{lang === 'fa' ? 'گالری' : 'Gallery'}</h3>
              <div className="chips">{p.gallery.map((g: any, i: number) => {
                const u = mediaUrl(g.image, 'card'); return u ? <img key={i} src={u} alt={g.image?.alt || p.name} loading="lazy" style={{ maxWidth: 220, borderRadius: 16 }} /> : null
              })}</div></>
            )}
          </div>
          <aside className="st">
            <h3>{t.specs}</h3>
            {(p.specs || []).map((s: any, i: number) => <div className="tr" key={i}><span>{s.label}</span><b>{s.value}</b></div>)}
            <a className="btn" href={wa} target="_blank" rel="noopener noreferrer">{t.orderWa}</a>
          </aside>
        </section>

        {others.length > 0 && (
          <section className="w more">
            <h2>{t.more}</h2>
            <div className="mc">
              {others.map((o: any) => (
                <Link className="oc" key={o.id} href={`/${lang}/products/${o.slug}`}>
                  {mediaUrl(o.mainImage, 'thumb') ? <img src={mediaUrl(o.mainImage, 'thumb')!} alt={o.name} style={{ height: 84, width: 'auto' }} /> : <Bottle shape={o.bottleShape} color={o.accentColor} />}
                  <b>{o.name}</b>
                </Link>
              ))}
            </div>
          </section>
        )}
        <div className="w"><footer><img src="/logo-footer.png" alt={settings.siteName} /><span>{settings.footerTagline}</span><span>{settings.footerRights}</span></footer></div>
      </main>
    </>
  )
}
