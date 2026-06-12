'use client'
import { motion } from 'framer-motion'
import { Terminal, ExternalLink } from 'lucide-react'
import { SyntaxBlock } from './SyntaxBlock'
import { Button } from './ui/Button'

const INSTALL_CMD = `# Install Glassbox
go install github.com/Glassbox-main/glassbox/cmd/glassbox@latest

# Run a trace
glassbox trace --tx <TX_HASH> --network testnet

# Simulate a contract call
glassbox simulate --wasm ./contract.wasm --fn transfer`

export function CTA() {
  return (
    <section className="py-24 px-6 border-t border-[#27272a] relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-b from-blue-600/8 to-transparent rounded-full blur-[80px]" />
      </div>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-3">Get Started</p>
          <h2 className="text-4xl font-black text-white mb-4 leading-tight">
            Start debugging in{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              minutes
            </span>
          </h2>
          <p className="text-slate-400 mb-8 leading-relaxed">
            Install Glassbox with a single command. Works on macOS, Linux, and Windows.
            No configuration needed to get started.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="primary"
              size="lg"
              onClick={() => window.open('https://github.com/Glassbox-main/glassbox', '_blank')}
            >
              <ExternalLink size={16} /> View on GitHub
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => window.open('https://github.com/Glassbox-main/glassbox/tree/main/docs', '_blank')}
            >
              Read the Docs
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="rounded-2xl border border-[#27272a] overflow-hidden shadow-2xl shadow-black/50">
            <div className="flex items-center gap-2 px-4 py-3 bg-[#0f0f12] border-b border-[#27272a]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-amber-500/70" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
              </div>
              <div className="flex-1 flex items-center justify-center">
                <div className="flex items-center gap-1.5 px-3 py-0.5 rounded bg-white/5 text-xs text-slate-500">
                  <Terminal size={10} /> terminal
                </div>
              </div>
            </div>
            <SyntaxBlock code={INSTALL_CMD} language="bash" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
