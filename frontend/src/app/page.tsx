// Copyright (c) 2026 dotandev
// SPDX-License-Identifier: MIT OR Apache-2.0

'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, AlertCircle } from 'lucide-react'
import { toast } from 'sonner'

import { Navbar }        from '@/components/Navbar'
import { Hero }          from '@/components/Hero'
import { TraceExplorer } from '@/components/TraceExplorer'
import { RecentHashes }  from '@/components/RecentHashes'
import { Features }      from '@/components/Features'
import { Stats }         from '@/components/Stats'
import { CTA }           from '@/components/CTA'
import { Footer }        from '@/components/Footer'
import { SAMPLE_TRACES } from '@/lib/data'

export default function Home() {
  const [trace, setTrace] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [notFound, setNotFound] = useState(false)
  const explorerRef = useRef<HTMLDivElement>(null)

  const handleSearch = (hash: string) => {
    setLoading(true)
    setTrace(null)
    setNotFound(false)

    explorerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })

    setTimeout(() => {
      const found = SAMPLE_TRACES[hash]
      if (found) {
        setTrace(found)
        toast.success('Trace loaded')
      } else {
        // Generate a plausible trace for unknown hashes
        const base = SAMPLE_TRACES['sample-tx-hash-12345']
        setTrace({ ...base, transaction_hash: hash, states: base.states.slice(0, 3), status: 'SUCCESS' })
        toast.info('Demo trace generated for unknown hash')
      }
      setLoading(false)
    }, 900)
  }

  return (
    <div className="min-h-screen" style={{ background: 'radial-gradient(ellipse at 50% 0%, #0d1a2e 0%, #080b12 60%, #06080f 100%)', color: '#f8fafc' }}>
      <Navbar />

      {/* Hero */}
      <Hero onSearch={handleSearch} />

      {/* Explorer Section */}
      <section id="explorer" className="max-w-5xl mx-auto px-6 pb-16" ref={explorerRef}>
        {/* Recent hashes - show when no trace loaded */}
        {!trace && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <RecentHashes onSelect={handleSearch} />
          </motion.div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-28">
            <div className="relative mb-6">
              <div className="w-14 h-14 rounded-full border-4 border-blue-500/20 border-t-blue-500 animate-spin" />
              <div className="absolute inset-2 w-10 h-10 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.7s' }} />
            </div>
            <p className="text-slate-400 font-medium">Navigating ledger state…</p>
            <p className="text-xs text-slate-600 mt-1">Fetching execution trace</p>
          </div>
        )}

        {/* Trace result */}
        <AnimatePresence mode="wait">
          {trace && !loading && (
            <TraceExplorer key={trace.transaction_hash} trace={trace} />
          )}
        </AnimatePresence>

        {/* Not found */}
        {notFound && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 rounded-2xl border border-dashed border-[#27272a]"
          >
            <AlertCircle className="mx-auto text-slate-600 mb-4" size={40} />
            <h3 className="text-lg font-bold mb-2 text-white">Trace not found</h3>
            <p className="text-slate-500 text-sm">No trace found for that hash.</p>
          </motion.div>
        )}
      </section>

      <Features />
      <Stats />
      <CTA />
      <Footer />
    </div>
  )
}
