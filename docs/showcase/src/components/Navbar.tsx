'use client'
import { useState, useEffect } from 'react'
import { Box, Menu, X, ExternalLink } from 'lucide-react'
import { Button } from './ui/Button'

const LINKS = [
  { label: 'Explorer', href: '#explorer' },
  { label: 'Features', href: '#features' },
  { label: 'Stats',    href: '#stats' },
  { label: 'Docs',     href: 'https://github.com/Glassbox-main/glassbox', external: true },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#0a0a0b]/90 backdrop-blur-xl border-b border-[#27272a] shadow-xl' : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 font-extrabold text-lg group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center group-hover:scale-105 transition-transform">
            <Box size={16} className="text-white" />
          </div>
          <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Glassbox
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {LINKS.map(l => (
            <a
              key={l.label}
              href={l.href}
              target={l.external ? '_blank' : undefined}
              rel={l.external ? 'noopener noreferrer' : undefined}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-white/6 transition-all"
            >
              {l.label}
              {l.external && <ExternalLink size={11} className="opacity-50" />}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Button
            variant="primary"
            size="sm"
            onClick={() => window.open('https://github.com/Glassbox-main/glassbox', '_blank')}
          >
            View on GitHub
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden p-2 text-slate-400 hover:text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#0a0a0b]/95 backdrop-blur-xl border-t border-[#27272a] px-6 py-4 flex flex-col gap-2">
          {LINKS.map(l => (
            <a
              key={l.label}
              href={l.href}
              target={l.external ? '_blank' : undefined}
              rel={l.external ? 'noopener noreferrer' : undefined}
              className="px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-white/6 transition-all"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <Button variant="primary" size="sm" className="mt-2 w-full justify-center"
            onClick={() => window.open('https://github.com/Glassbox-main/glassbox', '_blank')}>
            View on GitHub
          </Button>
        </div>
      )}
    </nav>
  )
}
