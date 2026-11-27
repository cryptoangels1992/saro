import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getData, isLang, mediaUrl, siteUrl, waLink } from '@/lib/cms'
import { buildMetadata } from '@/lib/seo'
import { UI } from '@/lib/i18n'
import Nav from '@/components/Nav'
import AboutCards from '@/components/AboutCards'
import { Bold, Bottle, JsonLd, Lines } from '@/components/Bits'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const { settings, home } = await getData(lang)
  return buildMetadata({
    lang, path: '', base: siteUrl(settings), siteName: settings.siteName,
    title: home.seo?.metaTitle || settings.siteName,
    description: home.seo?.metaDescription || undefined,
    image: mediaUrl(home.seo?.ogImage, 'large'),
    noindex: home.seo?.noindex,
  })
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = UI[lang]
  const { settings, home, products } = await getData(lang)
  const base = siteUrl(settings)
  const logo = mediaUrl(settings.logo, 'card') || '/logo.png'
  const wa = waLink(settings.whatsappNumber)
  const hero = home.hero || {}
  const about = home.about || {}
  const heroImg = mediaUrl(hero.backgroundImage, 'large')
  const marquee = (home.marquee || []).map((m: any) => m.text)
  const marqueeLine = marquee.join('●')

  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Organization', name: settings.siteName, url: base,
        logo: `${base}${logo}`, telephone: settings.phone || undefined,
        address: settings.address || undefined,
      }} />
      <header className="top">
        <div className="bg" aria-hidden="true">
          {heroImg && <img className="hero-img" src={heroImg} alt="" />}
          <svg width="26%" viewBox="0 0 100 220" style={{ left: '4%', bottom: '-8%', transform: 'rotate(-8deg)' }}><use href="#b1" /></svg>
          <svg width="30%" viewBox="0 0 140 200" style={{ left: '30%', bottom: '-20%', transform: 'rotate(6deg)' }}><use href="#b3" /></svg>
        </div>
        <Nav lang={lang} logo={logo} wa={wa} altHref={`/${lang === 'fa' ? 'en' : 'fa'}`} />
        <div>
          <span className="tag">{hero.tag}</span>
          <h1>{hero.title}</h1>
        </div>
        <div className="top-bot">
          <div className="steps">{(hero.steps || []).map((s: any, i: number) => <span key={i}>{s.text}</span>)}</div>
          <div>
            <div className="desc"><Lines text={hero.description} /></div>
            <div>
              <a className="btn" href="#products">{hero.primaryButton}</a>
              <a className="btn white" href={wa} target="_blank" rel="noopener noreferrer">{hero.secondaryButton}</a>
            </div>
          </div>
        </div>
      </header>

      <div className="marquee" aria-hidden="true">
        <div>{marqueeLine}●{marqueeLine}●</div>
      </div>

      <main>
        <section id="about" className="w about">
          <h2>{about.heading}</h2>
          <div>
            <p><Bold text={about.text} /></p>
            <AboutCards items={about.items || []} waHref={wa} />
          </div>
        </section>

        <section id="products" className="w">
          <div className="sec-head">
            <h2>{home.productsSection?.heading}</h2>
            <p>{home.productsSection?.subheading}</p>
          </div>
          {products.map((p: any) => {
            const img = mediaUrl(p.mainImage, 'card')
            const card = (p.specs || []).filter((s: any) => s.showOnCard).slice(0, 6)
            const msg = p.whatsappMessage || t.orderMsg + p.name
            return (
              <article className="prod" key={p.id}>
                <Link className="pic" href={`/${lang}/products/${p.slug}`}>
                  {p.badge && <i>{p.badge}</i>}
                  {img ? <img className="cover" src={img} alt={p.mainImage?.alt || p.name} loading="lazy" />
                       : <Bottle shape={p.bottleShape} color={p.accentColor} width="38%" />}
                </Link>
                <div className="info">
                  <div>
                    <h3>{p.name}</h3>
                    <p>{p.summary}</p>
                  </div>
                  <div className="specs">
                    {card.map((s: any, i: number) => <div key={i}><small>{s.label}</small><b>{s.value}</b></div>)}
                  </div>
                  <div className="bt">
                    <a className="btn" href={waLink(settings.whatsappNumber, msg)} target="_blank" rel="noopener noreferrer">{t.orderWa}</a>
                    <Link className="btn white" href={`/${lang}/products/${p.slug}`}>{t.details}</Link>
                  </div>
                </div>
              </article>
            )
          })}
        </section>

        <section id="order" className="w">
          <div className="cta">
            <h2>{home.cta?.heading}</h2>
            <p>{home.cta?.text}</p>
            <a className="btn dark" href={wa} target="_blank" rel="noopener noreferrer">{home.cta?.button}</a>
            <small>{[settings.phone || settings.whatsappNumber, settings.address].filter(Boolean).join(' | ')}</small>
          </div>
          <footer>
            <img src="/logo-footer.png" alt={settings.siteName} />
            <span>{settings.footerTagline}</span>
            <span>{settings.footerRights}</span>
          </footer>
        </section>
      </main>
    </>
  )
}
