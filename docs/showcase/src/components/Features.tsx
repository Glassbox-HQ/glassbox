'use client'
import { motion } from 'framer-motion'
import { Terminal, Shield, BarChart2, GitBranch, Layers, Zap, Code2, Eye, RefreshCw } from 'lucide-react'
import { Card } from './ui/Card'

const FEATURES = [
  {
    icon: <Terminal size={20} />,
    title: 'Step-by-step Replay',
    desc: 'Walk through every instruction of your contract execution. Inspect memory and state at each step.',
    color: 'from-blue-500 to-blue-600',
    glow: 'group-hover:shadow-blue-500/20',
  },
  {
    icon: <Shield size={20} />,
    title: 'Security Scanning',
    desc: 'Automatic detection of reentrancy, overflow, auth bypass, and other common vulnerabilities.',
    color: 'from-red-500 to-orange-500',
    glow: 'group-hover:shadow-orange-500/20',
  },
  {
    icon: <BarChart2 size={20} />,
    title: 'Gas Profiling',
    desc: 'Visualise gas consumption per function and find expensive operations instantly with pie & bar charts.',
    color: 'from-amber-500 to-yellow-500',
    glow: 'group-hover:shadow-yellow-500/20',
  },
  {
    icon: <GitBranch size={20} />,
    title: 'Source Mapping',
    desc: 'Map bytecode execution back to your Rust source lines via DWARF debug info.',
    color: 'from-emerald-500 to-green-500',
    glow: 'group-hover:shadow-green-500/20',
  },
  {
    icon: <Layers size={20} />,
    title: 'Snapshot Diffing',
    desc: 'Compare ledger state before and after execution. See exactly what changed and why.',
    color: 'from-purple-500 to-violet-500',
    glow: 'group-hover:shadow-purple-500/20',
  },
  {
    icon: <Zap size={20} />,
    title: 'Simulation Mode',
    desc: 'Simulate transactions locally without broadcasting. Great for pre-flight checks.',
    color: 'from-indigo-500 to-blue-500',
    glow: 'group-hover:shadow-indigo-500/20',
  },
  {
    icon: <Code2 size={20} />,
    title: 'TypeScript Bindings',
    desc: 'Auto-generate fully-typed TypeScript client bindings from your contract ABI.',
    color: 'from-sky-500 to-cyan-500',
    glow: 'group-hover:shadow-cyan-500/20',
  },
  {
    icon: <Eye size={20} />,
    title: 'Contract Events',
    desc: 'Inspect every diagnostic event emitted by your contract, decoded and formatted.',
    color: 'from-pink-500 to-rose-500',
    glow: 'group-hover:shadow-pink-500/20',
  },
  {
    icon: <RefreshCw size={20} />,
    title: 'Live Watch Mode',
    desc: 'Watch your WASM file for changes and automatically re-run simulations on save.',
    color: 'from-teal-500 to-emerald-500',
    glow: 'group-hover:shadow-teal-500/20',
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 px-6 border-t border-[#27272a]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-3">Capabilities</p>
          <h2 className="text-4xl font-black text-white mb-4">
            Everything you need to{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              debug & audit
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            A complete toolkit for inspecting, replaying, and securing Soroban smart contract executions.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
            >
              <Card hover className={`p-5 h-full group transition-all duration-300 hover:shadow-xl ${f.glow}`}>
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  {f.icon}
                </div>
                <h3 className="font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
