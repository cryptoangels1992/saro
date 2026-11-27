import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'
import config from './payload.config'

const read = (f: string) => JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'seed-data', f), 'utf8'))

// ردیف‌های آرایه باید در هر دو زبان id یکسان داشته باشند، وگرنه ترجمه‌ها گم می‌شوند
function align(src: any, saved: any): any {
  if (Array.isArray(src))
    return src.map((item, i) => ({ ...align(item, saved?.[i]), ...(saved?.[i]?.id ? { id: saved[i].id } : {}) }))
  if (src && typeof src === 'object')
    return Object.fromEntries(Object.entries(src).map(([k, v]) => [k, v && typeof v === 'object' ? align(v, saved?.[k]) : v]))
  return src
}

async function run() {
  const payload = await getPayload({ config })

  // کاربر ادمین (اگر وجود نداشته باشد)
  const users = await payload.find({ collection: 'users', limit: 1 })
  if (!users.totalDocs && process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    await payload.create({ collection: 'users', data: { email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD } })
    console.log('admin created:', process.env.ADMIN_EMAIL)
  }

  // تنظیمات سایت
  const s = read('settings.json')
  const sFa = await payload.updateGlobal({ slug: 'site-settings', locale: 'fa', data: { ...s.fa, whatsappNumber: '' } })
  await payload.updateGlobal({ slug: 'site-settings', locale: 'en', data: align(s.en, sFa) })

  // صفحهٔ اصلی
  const h = read('homepage.json')
  const hFa = await payload.updateGlobal({ slug: 'home-page', locale: 'fa', data: h.fa })
  await payload.updateGlobal({ slug: 'home-page', locale: 'en', data: align(h.en, hFa) })

  // محصولات
  for (const p of read('products.json')) {
    const exists = await payload.find({ collection: 'products', where: { slug: { equals: p.slug } }, limit: 1 })
    if (exists.totalDocs) { console.log('skip', p.slug); continue }
    const fa = await payload.create({ collection: 'products', locale: 'fa', data: { slug: p.slug, order: p.order, bottleShape: p.bottleShape, accentColor: p.accentColor, ...p.fa } })
    await payload.update({ collection: 'products', id: fa.id, locale: 'en', data: align(p.en, fa) })
    console.log('created', p.slug)
  }

  console.log('Seed done ✔')
  process.exit(0)
}

run().catch((e) => { console.error(e); process.exit(1) })
