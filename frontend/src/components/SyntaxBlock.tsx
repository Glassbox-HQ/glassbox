'use client'
import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { Light as SyntaxHighlighter } from 'react-syntax-highlighter'
import json from 'react-syntax-highlighter/dist/esm/languages/hljs/json'
import bash from 'react-syntax-highlighter/dist/esm/languages/hljs/bash'
import { atomOneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs'

SyntaxHighlighter.registerLanguage('json', json)
SyntaxHighlighter.registerLanguage('bash', bash)

export function SyntaxBlock({ code, language = 'json' }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="relative group rounded-xl overflow-hidden border border-[#27272a]">
      <button
        onClick={copy}
        className="absolute top-2 right-2 z-10 p-1.5 rounded-md bg-white/5 border border-white/10 text-slate-500 hover:text-white opacity-0 group-hover:opacity-100 transition-all"
      >
        {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
      </button>
      <SyntaxHighlighter
        language={language}
        style={atomOneDark}
        customStyle={{
          margin: 0,
          padding: '1rem',
          background: '#09090b',
          fontSize: '0.8rem',
          borderRadius: 0,
          maxHeight: '280px',
          overflow: 'auto',
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  )
}
