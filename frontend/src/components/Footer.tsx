'use client'
import { Box, ExternalLink } from 'lucide-react'

type FooterLink = { label: string; href: string; external: boolean }

const LINKS: Record<string, FooterLink[]> = {
  Product: [
    { label: 'Trace Explorer', href: '#explorer', external: false },
    { label: 'Gas Profiler', href: '#features', external: false },
    { label: 'Security Scanner', href: '#features', external: false },
    { label: 'Source Mapping', href: '#features', external: false },
  ],
  Resources: [
    { label: 'Documentation', href: 'https://github.com/Glassbox-main/glassbox', external: true },
    { label: 'GitHub', href: 'https://github.com/Glassbox-main/glassbox', external: true },
    { label: 'Changelog', href: '#', external: false },
    { label: 'Contributing', href: 'https://github.com/Glassbox-main/glassbox', external: true },
  ],
  Ecosystem: [
    { label: 'Stellar', href: 'https://stellar.org', external: true },
    { label: 'Soroban', href: 'https://soroban.stellar.org', external: true },
    { label: 'Stellar Docs', href: 'https://developers.stellar.org', external: true },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-[#27272a] pt-16 pb-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-extrabold text-lg mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <Box size={14} className="text-white" />
              </div>
              <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Glassbox
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              The smart contract debugger for the Soroban ecosystem.
              Open source, MIT licensed.
            </p>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([section, links]) => (
            <div key={section}>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">{section}</p>
              <ul className="space-y-2.5">
                {links.map(l => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={l.external ? '_blank' : undefined}
                      rel={l.external ? 'noopener noreferrer' : undefined}
                      className="text-sm text-slate-500 hover:text-white transition-colors flex items-center gap-1"
                    >
                      {l.label}
                      {l.external && <ExternalLink size={10} className="opacity-50" />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#27272a] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-600">
            © 2026 Glassbox. MIT OR Apache-2.0 License.
          </p>
          <p className="text-sm text-slate-600">
            Built for the <a href="https://stellar.org" className="text-blue-500/70 hover:text-blue-400 transition-colors" target="_blank" rel="noopener noreferrer">Stellar</a> / Soroban ecosystem
          </p>
        </div>
      </div>
    </footer>
  )
}
