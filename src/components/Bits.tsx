import React from 'react'
import { DEFS_SVG, WA_SVG } from '@/lib/svg'

const SHAPES: Record<string, { vb: string; w: string }> = {
  b1: { vb: '0 0 100 220', w: '150px' },
  b2: { vb: '0 0 120 170', w: '210px' },
  b3: { vb: '0 0 140 200', w: '220px' },
}

export function BottleDefs() {
  return <div dangerouslySetInnerHTML={{ __html: DEFS_SVG }} />
}

export function Bottle({ shape = 'b1', color = '#E3B53C', width, big }: { shape?: string; color?: string; width?: string; big?: boolean }) {
  const s = SHAPES[shape] ?? SHAPES.b1
  const style = { '--cap': color, width: width ?? (big ? s.w : undefined) } as React.CSSProperties
  return (
    <svg viewBox={s.vb} style={style} aria-hidden="true">
      <use href={`#${shape}`} />
    </svg>
  )
}

export function WaIcon() {
  return <i dangerouslySetInnerHTML={{ __html: WA_SVG }} />
}

export function Bold({ text }: { text?: string }) {
  if (!text) return null
  return <>{text.split(/\*\*(.+?)\*\*/g).map((p, i) => (i % 2 ? <b key={i}>{p}</b> : <React.Fragment key={i}>{p}</React.Fragment>))}</>
}

export function Lines({ text }: { text?: string }) {
  if (!text) return null
  return <>{text.split('\n').map((l, i) => (<React.Fragment key={i}>{i > 0 && <br />}{l}</React.Fragment>))}</>
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}
