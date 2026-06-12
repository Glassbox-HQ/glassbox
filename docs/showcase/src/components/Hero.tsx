'use client'
import { motion } from 'framer-motion'
import { Search, Activity, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Button } from './ui/Button'

export function Hero({ onSearch }: { onSearch: (hash: string) => void }) {
  const [hash, setHash] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (hash.trim()) onSearch(hash.trim())
  }

  const tryDemo = (h: string) => {
    setHash(h)
    onSearch(h)
    document.getElementById('explorer')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 pb-12 overflow-hidden text-center">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-600/10 rounded-full blur-[160px]" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-indigo-600/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-purple-600/6 rounded-full blur-[100px]" />
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.02]"
          style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="max-w-4xl w-full"
      >
        {/* Pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-semibold mb-7 backdrop-blur-sm"
        >
          <Activity size={12} className="animate-pulse" />
          Smart Contract Debugger · Soroban / Stellar
          <Sparkles size={11} />
        </motion.div>

        {/* Headline */}
        <h1 className="text-6xl md:text-7xl font-black mb-5 leading-[1.05] tracking-tight">
          <span className="bg-gradient-to-br from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Debug Contracts
          </span>
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            With Clarity
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Glassbox gives you step-by-step execution traces, gas profiling,
          security scanning, and source mapping for every Soroban smart contract transaction.
        </p>

        {/* Search */}
        <form id="search-form" onSubmit={submit} className="relative max-w-2xl mx-auto mb-5">
          <div className="relative flex items-center rounded-2xl border border-[#27272a] bg-[#141417]/90 backdrop-blur-md overflow-hidden focus-within:border-blue-500/60 focus-within:shadow-xl focus-within:shadow-blue-500/10 transition-all duration-200">
            <Search size={18} className="absolute left-4 text-slate-500 pointer-events-none" />
            <input
              type="text"
              value={hash}
              onChange={e => setHash(e.target.value)}
              placeholder="Enter transaction hash…"
              className="flex-1 bg-transparent pl-11 pr-4 py-4 text-base text-white placeholder:text-slate-600 outline-none"
            />
            <Button type="submit" variant="primary" size="md" className="m-2 shrink-0">
              Explore Trace
            </Button>
          </div>
        </form>

        {/* Demo chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
          <span className="text-slate-600">Try a demo:</span>
          {[
            { label: 'Failed Transfer', hash: 'sample-tx-hash-12345' },
            { label: 'Successful Swap', hash: 'abc-success-tx-99999' },
          ].map(d => (
            <button
              key={d.hash}
              onClick={() => tryDemo(d.hash)}
              className="px-3 py-1 rounded-full border border-[#27272a] bg-white/3 text-slate-400 hover:text-white hover:border-blue-500/40 hover:bg-blue-500/8 transition-all text-xs font-mono"
            >
              {d.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-slate-600 animate-pulse" />
        <span className="text-xs text-slate-600">scroll</span>
      </motion.div>
    </section>
  )
}
