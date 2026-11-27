import Link from 'next/link'
import { WaIcon } from './Bits'
import { UI } from '@/lib/i18n'
import type { Lang } from '@/lib/cms'

export default function Nav({ lang, logo, wa, altHref }: { lang: Lang; logo: string; wa: string; altHref: string }) {
  const t = UI[lang]
  return (
    <div className="hnav tab">
      <Link className="logo" href={`/${lang}`}>
        <img src={logo} alt="Saropel" />
        <span className="wm">SAROPEL</span>
      </Link>
      <nav className="links">
        <Link href={`/${lang}#about`}>{t.about}</Link>
        <Link href={`/${lang}#products`}>{t.products}</Link>
        <Link href={`/${lang}#order`}>{t.order}</Link>
      </nav>
      <div className="acts">
        <Link className="lang" href={altHref} hrefLang={lang === 'fa' ? 'en' : 'fa'} aria-label="Language">{t.switchLabel}</Link>
        <a className="pill" href={wa} target="_blank" rel="noopener noreferrer">
          <WaIcon />
          <span>{t.orderWa}</span>
        </a>
      </div>
    </div>
  )
}
