import './../site.css'
import React from 'react'
import { BottleDefs } from '@/components/Bits'

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const l = lang === 'en' ? 'en' : 'fa'
  return (
    <html lang={l} dir={l === 'fa' ? 'rtl' : 'ltr'}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700&family=Inter:wght@300;400;600;800&family=Vazirmatn:wght@300;400;600;900&display=swap" />
      </head>
      <body>
        <BottleDefs />
        {children}
      </body>
    </html>
  )
}
