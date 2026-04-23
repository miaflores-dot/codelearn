'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { useProgressStore } from '@/store/progressStore'

const links = [
  { href: '/courses',    label: 'Cursos',      icon: '📚' },
  { href: '/playground', label: 'Playground',  icon: '⚡' },
  { href: '/videos',     label: 'Videos',      icon: '🎬' },
  { href: '/examples',   label: 'Ejemplos',    icon: '💡' },
  { href: '/blockchain',   label: 'Blockchain',   icon: '🔗' },
  { href: '/certificates', label: 'Certificados', icon: '🏆' },
]

export default function Navbar() {
  const pathname = usePathname()
  const xp = useProgressStore((s) => s.xp)
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/60 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <span className="text-2xl">🎓</span>
          <span className="gradient-text">CodeLearn</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(({ href, label, icon }) => (
            <Link
              key={href}
              href={href}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5
                ${pathname.startsWith(href)
                  ? 'bg-sky-500/20 text-sky-400'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <span>{icon}</span> {label}
            </Link>
          ))}
        </div>

        {/* XP Badge + CTA */}
        <div className="hidden md:flex items-center gap-3">
          {xp > 0 && (
            <div className="flex items-center gap-1.5 bg-yellow-500/10 border border-yellow-500/20 rounded-full px-3 py-1 text-yellow-400 text-xs font-bold">
              ⚡ {xp} XP
            </div>
          )}
          <Link
            href="/courses"
            className="bg-sky-500 hover:bg-sky-400 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Empezar gratis
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-slate-400 hover:text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/5 bg-black/90 px-4 py-3 flex flex-col gap-1">
          {links.map(({ href, label, icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`px-3 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2
                ${pathname.startsWith(href) ? 'bg-sky-500/20 text-sky-400' : 'text-slate-300'}`}
            >
              {icon} {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
