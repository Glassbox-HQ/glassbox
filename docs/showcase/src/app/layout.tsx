// Copyright (c) 2026 dotandev
// SPDX-License-Identifier: MIT OR Apache-2.0

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Glassbox — Smart Contract Trace Explorer',
  description: 'Inspect, debug and replay Soroban smart contract execution traces with pin-point accuracy.',
  keywords: ['glassbox', 'soroban', 'stellar', 'smart contract', 'debugger', 'trace'],
  openGraph: {
    title: 'Glassbox Trace Explorer',
    description: 'Debug Soroban smart contracts visually.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#141417',
              border: '1px solid #27272a',
              color: '#f8fafc',
            },
          }}
        />
      </body>
    </html>
  )
}
