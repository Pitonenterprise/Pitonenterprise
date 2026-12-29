'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { CurrencySwitcher } from './CurrencySwitcher'

type Item = { label: string; href: string }

const rowClass =
  'block py-3 text-[14px] uppercase tracking-[1.5px] text-foreground transition hover:text-wine'
const subClass = 'block py-2.5 pl-4 text-[15px] text-foreground/80 transition hover:text-wine'

// Phone navigation. A modal <dialog> gives us focus trapping, Escape to close, and the top
// layer (the header's backdrop-filter would otherwise trap a fixed-position drawer inside it).
export function MobileMenu({ categories, collections }: { categories: Item[]; collections: Item[] }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const close = () => ref.current?.close()

  // The menu is phone-only: close it if the screen grows (e.g. a tablet is rotated).
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)')
    const onChange = () => desktop.matches && ref.current?.close()
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  return (
    <div className="flex md:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          ref.current?.showModal()
          setOpen(true)
        }}
        className="-m-2.5 p-2.5 text-foreground/80 transition hover:text-wine"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>

      <dialog
        ref={ref}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        // A click on the dialog element itself (not its content) is a click on the backdrop.
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-0 h-dvh max-h-none w-[84vw] max-w-[340px] -translate-x-full bg-background text-foreground transition-transform duration-300 backdrop:bg-black/45 open:translate-x-0 starting:open:-translate-x-full motion-reduce:transition-none"
      >
        <div className="flex h-full flex-col overflow-y-auto overscroll-contain">
          <div className="flex items-center justify-between border-b border-line px-6 py-4">
            <span className="font-display text-[22px] tracking-[1px] text-wine">Menu</span>
            <button type="button" aria-label="Close menu" onClick={close} className="-m-2.5 p-2.5 text-foreground/80 hover:text-wine">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="m5 5 14 14M19 5 5 19" />
              </svg>
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 divide-y divide-line px-6">
            <Link href="/" onClick={close} className={rowClass}>Home</Link>
            <Section label="Shop" href="/products" items={categories} onNavigate={close} />
            <Section label="Collections" href="/collections" items={collections} onNavigate={close} />
            <Link href="/about" onClick={close} className={rowClass}>About</Link>
            <Link href="/blog" onClick={close} className={rowClass}>Blog</Link>
            <Link href="/account" onClick={close} className={rowClass}>Account</Link>
            <Link href="/wishlist" onClick={close} className={rowClass}>Wishlist</Link>
          </nav>

          <div className="flex items-center justify-between border-t border-line px-6 py-4">
            <span className="text-[13px] text-foreground/80">Currency</span>
            <CurrencySwitcher />
          </div>
        </div>
      </dialog>
    </div>
  )
}

function Section({ label, href, items, onNavigate }: Item & { items: Item[]; onNavigate: () => void }) {
  return (
    <div className="py-0.5">
      <Link href={href} onClick={onNavigate} className={rowClass}>{label}</Link>
      {items.length > 0 && (
        <div className="pb-2">
          {items.map((it) => (
            <Link key={it.href} href={it.href} onClick={onNavigate} className={subClass}>{it.label}</Link>
          ))}
        </div>
      )}
    </div>
  )
}
