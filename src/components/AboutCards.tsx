'use client'
import { useState } from 'react'

type Item = { label?: string; title: string; body?: string; chips?: { text: string }[]; showWhatsappButton?: boolean; buttonText?: string }

export default function AboutCards({ items, waHref }: { items: Item[]; waHref: string }) {
  const [i, setI] = useState(0)
  return (
    <>
      <div className="bento">
        {items.map((it, k) => (
          <button key={k} type="button" aria-pressed={i === k} onClick={() => setI(k)}>
            <small>{it.label}</small>
            <b>{it.title}</b>
          </button>
        ))}
      </div>
      <div className="detail">
        {items.map((it, k) => (
          <div className="pane" key={k} hidden={i !== k}>
            <h3>{it.title}</h3>
            <p>{it.body}</p>
            <div className="chips">{it.chips?.map((c, j) => <span key={j}>{c.text}</span>)}</div>
            {it.showWhatsappButton && <a className="btn" href={waLink(waHref)} target="_blank" rel="noopener noreferrer">{it.buttonText}</a>}
          </div>
        ))}
      </div>
    </>
  )
}
const waLink = (h: string) => h
