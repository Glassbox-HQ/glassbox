'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronDown, ChevronRight, AlertCircle, CheckCircle2,
  Database, Cpu, Copy, Hash, Clock, Layers,
  Zap, Activity, List, BarChart2, Bell
} from 'lucide-react'
import { toast } from 'sonner'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts'
import { SyntaxBlock } from './SyntaxBlock'
import { Badge } from './ui/Badge'
import { Card, CardHeader, CardBody } from './ui/Card'
import { Button } from './ui/Button'
import type { Trace, TraceStep } from '@/lib/data'
import { formatGas, shortenHash, timeAgo } from '@/lib/utils'

const TAB_COLORS = ['#3b82f6', '#6366f1', '#8b5cf6', '#ec4899']

function GasBar({ used, limit }: { used: number; limit: number }) {
  const pct = Math.round((used / limit) * 100)
  const color = pct > 85 ? '#ef4444' : pct > 60 ? '#f59e0b' : '#10b981'
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-slate-500">
        <span>{formatGas(used)} used</span>
        <span>{pct}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ background: color }}
        />
      </div>
    </div>
  )
}

function StepRow({ step, expanded, onToggle }: {
  step: TraceStep
  expanded: boolean
  onToggle: () => void
}) {
  const isError = !!step.error
  const depthPad = step.depth * 20

  return (
    <div className={`rounded-xl border transition-all duration-200 overflow-hidden ${
      isError ? 'border-red-500/20 bg-red-500/3' : 'border-[#27272a] bg-[#141417]/60'
    } ${expanded ? 'shadow-lg' : 'hover:border-blue-500/20 hover:bg-[#1a1a20]/80'}`}>
      <button
        onClick={onToggle}
        className="w-full text-left px-4 py-3.5 flex items-center gap-3 hover:bg-white/[0.02] transition-colors"
        style={{ paddingLeft: `${16 + depthPad}px` }}
      >
        {/* Step number */}
        <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
          isError ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/15 text-blue-400'
        }`}>{step.step}</div>

        {/* Depth indicator */}
        {step.depth > 0 && (
          <div className="flex items-center gap-0.5 shrink-0">
            {Array.from({ length: step.depth }).map((_, i) => (
              <div key={i} className="w-0.5 h-5 bg-slate-700 rounded-full" />
            ))}
          </div>
        )}

        {/* Info */}
        <div className="flex-1 min-w-0 flex items-center gap-2 flex-wrap">
          <Badge variant={isError ? 'error' : step.operation === 'contract_init' ? 'purple' : 'default'}>
            {step.operation}
          </Badge>
          <span className="font-semibold text-sm text-white">{step.function ?? 'n/a'}</span>
          {step.return_value !== undefined && !isError && (
            <span className="text-xs text-emerald-400 font-mono">
              → {typeof step.return_value === 'object' ? JSON.stringify(step.return_value) : String(step.return_value)}
            </span>
          )}
          {isError && (
            <span className="text-xs text-red-400 font-mono truncate max-w-xs">{step.error}</span>
          )}
        </div>

        {/* Gas */}
        <span className="text-xs text-slate-600 font-mono hidden lg:block shrink-0">
          ⛽ {formatGas(step.gas)}
        </span>

        {/* Status icon */}
        {isError
          ? <AlertCircle size={15} className="text-red-400 shrink-0" />
          : <CheckCircle2 size={15} className="text-emerald-500/40 shrink-0" />
        }

        {expanded
          ? <ChevronDown size={15} className="text-slate-500 shrink-0" />
          : <ChevronRight size={15} className="text-slate-500 shrink-0" />
        }
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-[#27272a] bg-black/30"
          >
            <div className="p-5 grid md:grid-cols-2 gap-4">
              {step.host_state && (
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase mb-2 flex items-center gap-1.5">
                    <Database size={11} /> Host State
                  </p>
                  <SyntaxBlock code={JSON.stringify(step.host_state, null, 2)} />
                </div>
              )}
              {step.memory && (
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase mb-2 flex items-center gap-1.5">
                    <Cpu size={11} /> Memory View
                  </p>
                  <SyntaxBlock code={JSON.stringify(step.memory, null, 2)} />
                </div>
              )}
              {step.arguments && step.arguments.length > 0 && (
                <div className="md:col-span-2">
                  <p className="text-xs font-bold text-slate-500 uppercase mb-2">Arguments</p>
                  <div className="flex flex-wrap gap-2">
                    {step.arguments.map((a, i) => (
                      <code key={i} className="px-2.5 py-1 bg-white/5 border border-[#27272a] rounded-md text-xs text-slate-300 font-mono">
                        {typeof a === 'object' ? JSON.stringify(a) : String(a)}
                      </code>
                    ))}
                  </div>
                </div>
              )}
              {step.events && step.events.length > 0 && (
                <div className="md:col-span-2">
                  <p className="text-xs font-bold text-slate-500 uppercase mb-2 flex items-center gap-1.5">
                    <Bell size={11} /> Contract Events
                  </p>
                  <div className="space-y-2">
                    {step.events.map((ev, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-white/3 border border-[#27272a]">
                        <Badge variant="purple">{ev.topic}</Badge>
                        <code className="text-xs text-slate-300 font-mono">{JSON.stringify(ev.data)}</code>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {isError && (
                <div className="md:col-span-2 p-4 rounded-xl bg-red-500/6 border border-red-500/20">
                  <p className="text-xs font-bold text-red-400 uppercase mb-1.5 flex items-center gap-1.5">
                    <AlertCircle size={11} /> Error
                  </p>
                  <p className="text-sm font-mono text-red-300">{step.error}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

type Tab = 'trace' | 'gas' | 'events' | 'callgraph'

export function TraceExplorer({ trace }: { trace: Trace }) {
  const [expanded, setExpanded] = useState<number[]>([0])
  const [tab, setTab] = useState<Tab>('trace')

  const toggle = (i: number) =>
    setExpanded(p => p.includes(i) ? p.filter(x => x !== i) : [...p, i])

  const copy = (t: string) => { navigator.clipboard.writeText(t); toast.success('Copied!') }

  const hasFailed = trace.status === 'FAILED'
  const gasData = trace.states.map(s => ({ name: s.function ?? s.operation, gas: s.gas, step: s.step, error: !!s.error }))
  const eventCount = trace.states.reduce((n, s) => n + (s.events?.length ?? 0), 0)

  const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'trace',     label: 'Execution Trace', icon: <List size={13} /> },
    { id: 'gas',       label: 'Gas Profiler',     icon: <Zap size={13} /> },
    { id: 'events',    label: `Events (${eventCount})`, icon: <Bell size={13} /> },
    { id: 'callgraph', label: 'Call Graph',        icon: <Layers size={13} /> },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-5"
    >
      {/* ── Meta Card ── */}
      <Card>
        <CardBody className="flex flex-wrap gap-6 items-start justify-between">
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1.5">Transaction Hash</p>
            <div className="flex items-center gap-2 font-mono text-sm text-white">
              <Hash size={13} className="text-slate-500" />
              <span>{shortenHash(trace.transaction_hash, 12)}</span>
              <button onClick={() => copy(trace.transaction_hash)}>
                <Copy size={12} className="text-slate-600 hover:text-white transition-colors" />
              </button>
            </div>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1.5">Ledger</p>
            <p className="text-sm font-mono text-white">#{trace.ledger.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1.5">Time</p>
            <div className="flex items-center gap-1.5 text-sm text-slate-300">
              <Clock size={13} className="text-slate-500" />
              {timeAgo(trace.start_time)}
            </div>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1.5">Network</p>
            <Badge variant={trace.network === 'Mainnet' ? 'success' : 'warn'}>{trace.network}</Badge>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1.5">Status</p>
            <Badge variant={hasFailed ? 'error' : 'success'}>
              {hasFailed ? '✗ Failed' : '✓ Success'}
            </Badge>
          </div>
          <div className="w-40">
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1.5">Gas Usage</p>
            <GasBar used={trace.gas_used} limit={trace.gas_limit} />
          </div>
        </CardBody>
      </Card>

      {/* ── Stats row ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { icon: <Activity size={14} />, label: 'Steps', value: trace.states.length },
          { icon: <Zap size={14} />,      label: 'Gas Used', value: formatGas(trace.gas_used) },
          { icon: <Database size={14} />, label: 'State Changes', value: trace.states.filter(s => s.host_state).length },
          { icon: <AlertCircle size={14} />, label: 'Errors', value: trace.states.filter(s => s.error).length },
        ].map((s, i) => (
          <Card key={i} className="p-4 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">{s.icon}</div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">{s.label}</p>
              <p className="text-xl font-bold text-white">{s.value}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* ── Tabs ── */}
      <div className="flex gap-1.5 p-1 rounded-xl bg-white/3 border border-[#27272a] w-fit">
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
              tab === t.id
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                : 'text-slate-400 hover:text-white hover:bg-white/6'
            }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* ── Trace Tab ── */}
      {tab === 'trace' && (
        <div className="space-y-2">
          <div className="flex items-center justify-between mb-1">
            <p className="text-sm text-slate-500">{trace.states.length} steps</p>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => setExpanded(trace.states.map(s => s.step))}>
                Expand All
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setExpanded([])}>
                Collapse All
              </Button>
            </div>
          </div>
          {trace.states.map((s, i) => (
            <StepRow key={i} step={s} expanded={expanded.includes(i)} onToggle={() => toggle(i)} />
          ))}
        </div>
      )}

      {/* ── Gas Tab ── */}
      {tab === 'gas' && (
        <div className="grid md:grid-cols-2 gap-5">
          <Card>
            <CardHeader><p className="text-sm font-semibold text-white">Gas per Step</p></CardHeader>
            <CardBody>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={gasData} margin={{ top: 4, right: 4, left: -10, bottom: 4 }}>
                  <XAxis dataKey="step" tick={{ fill: '#475569', fontSize: 11 }} />
                  <YAxis tick={{ fill: '#475569', fontSize: 11 }} tickFormatter={v => formatGas(v)} />
                  <Tooltip
                    contentStyle={{ background: '#0f0f12', border: '1px solid #27272a', borderRadius: 8, fontSize: 12 }}
                    labelStyle={{ color: '#f8fafc', fontWeight: 600 }}
                    formatter={(v: any) => [v.toLocaleString(), 'Gas']}
                  />
                  <Bar dataKey="gas" radius={[4, 4, 0, 0]}>
                    {gasData.map((d, i) => (
                      <Cell key={i} fill={d.error ? '#ef4444' : TAB_COLORS[i % TAB_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardBody>
          </Card>

          <Card>
            <CardHeader><p className="text-sm font-semibold text-white">Gas Distribution</p></CardHeader>
            <CardBody>
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie
                    data={gasData}
                    dataKey="gas"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={85}
                    label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {gasData.map((_, i) => (
                      <Cell key={i} fill={TAB_COLORS[i % TAB_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ background: '#0f0f12', border: '1px solid #27272a', borderRadius: 8, fontSize: 12 }}
                    formatter={(v: any) => [v.toLocaleString(), 'Gas']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardBody>
          </Card>

          {/* Breakdown table */}
          <Card className="md:col-span-2">
            <CardHeader><p className="text-sm font-semibold text-white">Breakdown</p></CardHeader>
            <CardBody className="p-0">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#27272a]">
                    {['Step', 'Function', 'Operation', 'Gas', '% of Total'].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {trace.states.map((s, i) => (
                    <tr key={i} className="border-b border-[#27272a]/50 hover:bg-white/2 transition-colors">
                      <td className="px-5 py-3 font-mono text-blue-400">{s.step}</td>
                      <td className="px-5 py-3 font-semibold text-white">{s.function ?? '—'}</td>
                      <td className="px-5 py-3"><Badge variant="ghost">{s.operation}</Badge></td>
                      <td className="px-5 py-3 font-mono">{s.gas.toLocaleString()}</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full rounded-full bg-blue-500" style={{ width: `${(s.gas / trace.gas_used) * 100}%` }} />
                          </div>
                          <span className="text-xs text-slate-500">{((s.gas / trace.gas_used) * 100).toFixed(1)}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardBody>
          </Card>
        </div>
      )}

      {/* ── Events Tab ── */}
      {tab === 'events' && (
        <div className="space-y-3">
          {trace.states.flatMap((s, si) =>
            (s.events ?? []).map((ev, ei) => (
              <Card key={`${si}-${ei}`} className="p-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 shrink-0">
                    <Bell size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="purple">{ev.topic}</Badge>
                      <span className="text-xs text-slate-500">Step {s.step} · {s.function}</span>
                    </div>
                    <SyntaxBlock code={JSON.stringify(ev.data, null, 2)} />
                  </div>
                </div>
              </Card>
            ))
          )}
          {eventCount === 0 && (
            <div className="text-center py-12 text-slate-500">No contract events emitted</div>
          )}
        </div>
      )}

      {/* ── Call Graph Tab ── */}
      {tab === 'callgraph' && (
        <Card>
          <CardHeader><p className="text-sm font-semibold text-white">Call Graph</p></CardHeader>
          <CardBody>
            <div className="space-y-2">
              {trace.states.map((s, i) => (
                <div key={i} className="flex items-center gap-2" style={{ paddingLeft: `${s.depth * 24}px` }}>
                  {s.depth > 0 && <div className="w-4 h-px bg-slate-700" />}
                  <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm ${
                    s.error ? 'border-red-500/20 bg-red-500/5 text-red-400' : 'border-[#27272a] bg-white/3 text-white'
                  }`}>
                    <span className="text-xs font-mono text-slate-500">{s.step}</span>
                    <span className="font-semibold">{s.function ?? s.operation}</span>
                    <span className="text-xs text-slate-600 font-mono">{formatGas(s.gas)}</span>
                    {s.error && <AlertCircle size={12} className="text-red-400" />}
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      )}
    </motion.div>
  )
}
