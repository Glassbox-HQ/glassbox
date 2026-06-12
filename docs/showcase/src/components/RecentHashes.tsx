'use client'
import { motion } from 'framer-motion'
import { Clock, ArrowRight } from 'lucide-react'
import { RECENT_HASHES } from '@/lib/data'
import { Badge } from './ui/Badge'
import { shortenHash, timeAgo } from '@/lib/utils'

export function RecentHashes({ onSelect }: { onSelect: (hash: string) => void }) {
  return (
    <div className="mt-6">
      <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-3 flex items-center gap-1.5">
        <Clock size={11} /> Recent Traces
      </p>
      <div className="space-y-2">
        {RECENT_HASHES.map((r, i) => (
          <motion.button
            key={i}
            onClick={() => onSelect(r.hash)}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className="w-full flex items-center gap-3 p-3 rounded-xl border border-[#27272a] bg-white/2 hover:bg-white/5 hover:border-blue-500/30 transition-all text-left group"
          >
            <Badge variant={r.status === 'FAILED' ? 'error' : 'success'}>
              {r.status === 'FAILED' ? '✗' : '✓'}
            </Badge>
            <span className="flex-1 font-mono text-xs text-slate-400 group-hover:text-white transition-colors">
              {shortenHash(r.hash)}
            </span>
            <span className="text-xs text-slate-600">{r.fn}</span>
            <span className="text-xs text-slate-600">{timeAgo(r.time)}</span>
            <ArrowRight size={13} className="text-slate-600 group-hover:text-blue-400 transition-colors" />
          </motion.button>
        ))}
      </div>
    </div>
  )
}
