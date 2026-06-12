// Copyright (c) 2026 dotandev
// SPDX-License-Identifier: MIT OR Apache-2.0

export type TraceStep = {
  step: number
  timestamp: string
  operation: string
  contract_id: string
  function?: string
  arguments?: any[]
  return_value?: any
  error?: string
  gas: number
  depth: number
  host_state?: Record<string, any>
  memory?: Record<string, any>
  events?: { topic: string; data: any }[]
}

export type Trace = {
  transaction_hash: string
  start_time: string
  network: string
  gas_used: number
  gas_limit: number
  ledger: number
  status: 'SUCCESS' | 'FAILED'
  states: TraceStep[]
}

export const SAMPLE_TRACES: Record<string, Trace> = {
  'sample-tx-hash-12345': {
    transaction_hash: 'sample-tx-hash-12345',
    start_time: '2026-01-28T18:10:48.227Z',
    network: 'Testnet',
    gas_used: 847_230,
    gas_limit: 1_000_000,
    ledger: 58_204_312,
    status: 'FAILED',
    states: [
      {
        step: 0, depth: 0,
        timestamp: '2026-01-28T18:10:48.227Z',
        operation: 'contract_init',
        contract_id: 'CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQAHHAGCN4B2',
        function: 'initialize',
        arguments: ['admin', 1000000],
        gas: 52_000,
        host_state: { admin: 'GDQP2WVLQCS4UIWXWVX5Q7MLXJIJVLQHZ6V4W37', balance: 0 },
        events: [{ topic: 'contract_init', data: { version: '1.0.0' } }],
      },
      {
        step: 1, depth: 0,
        timestamp: '2026-01-28T18:10:48.230Z',
        operation: 'contract_call',
        contract_id: 'CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQAHHAGCN4B2',
        function: 'mint',
        arguments: ['GDQP2WVLQCS4UIWXWVX5Q7MLXJIJVLQHZ6V4W37', 500000],
        return_value: true,
        gas: 180_000,
        host_state: { balance: 500000, total_supply: 500000 },
        memory: { recipient: 'GDQP...4W37', temp_amount: 500000 },
        events: [{ topic: 'transfer', data: { from: 'contract', to: 'GDQP...', amount: 500000 } }],
      },
      {
        step: 2, depth: 0,
        timestamp: '2026-01-28T18:10:48.235Z',
        operation: 'contract_call',
        contract_id: 'CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQAHHAGCN4B2',
        function: 'transfer',
        arguments: ['GDQP2WVLQCS4UIWXWVX5Q7MLXJIJVLQHZ6V4W37', 'GC3CKNKCOIAQKBIISXGIBDXL4YLHXOLAUMMLQUMUV', 100000],
        gas: 210_000,
        host_state: { balance: 400000, total_supply: 500000 },
        memory: { amount: 100000, from_balance: 500000, to_balance: 100000 },
        events: [{ topic: 'transfer', data: { from: 'GDQP...', to: 'GC3C...', amount: 100000 } }],
      },
      {
        step: 3, depth: 1,
        timestamp: '2026-01-28T18:10:48.240Z',
        operation: 'balance_check',
        contract_id: 'CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQAHHAGCN4B2',
        function: 'get_balance',
        arguments: ['GDQP2WVLQCS4UIWXWVX5Q7MLXJIJVLQHZ6V4W37'],
        return_value: 400000,
        gas: 95_000,
        memory: { query_account: 'GDQP...4W37', result: 400000 },
      },
      {
        step: 4, depth: 0,
        timestamp: '2026-01-28T18:10:48.246Z',
        operation: 'contract_call',
        contract_id: 'CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQAHHAGCN4B2',
        function: 'transfer',
        arguments: ['GDQP2WVLQCS4UIWXWVX5Q7MLXJIJVLQHZ6V4W37', 'GC3CKNKCOIAQKBIISXGIBDXL4YLHXOLAUMMLQUMUV', 500000],
        error: 'insufficient balance: attempted 500000, available 400000',
        gas: 310_230,
        host_state: { balance: 400000, error_code: 'INSUFFICIENT_BALANCE' },
        memory: { attempted_amount: 500000, available_balance: 400000, error_triggered: true },
      },
    ],
  },
  'abc-success-tx-99999': {
    transaction_hash: 'abc-success-tx-99999',
    start_time: '2026-01-29T09:22:11.000Z',
    network: 'Mainnet',
    gas_used: 312_000,
    gas_limit: 1_000_000,
    ledger: 58_301_001,
    status: 'SUCCESS',
    states: [
      {
        step: 0, depth: 0,
        timestamp: '2026-01-29T09:22:11.000Z',
        operation: 'contract_call',
        contract_id: 'CAQEUWBHMKL5IQQJQJNXNJLXIVLXKQOABIIXJZQW5SNMK7UKTHRPQ3Y',
        function: 'swap',
        arguments: ['USDC', 'XLM', 1000],
        return_value: { received: 9870, fee: 130 },
        gas: 312_000,
        host_state: { pool_usdc: 49000, pool_xlm: 510130 },
        memory: { input: 1000, output: 9870, slippage: 0.013 },
        events: [{ topic: 'swap', data: { tokenIn: 'USDC', tokenOut: 'XLM', amountIn: 1000, amountOut: 9870 } }],
      },
    ],
  },
}

export const RECENT_HASHES = [
  { hash: 'sample-tx-hash-12345', status: 'FAILED' as const, time: '2026-01-28T18:10:48.227Z', fn: 'transfer' },
  { hash: 'abc-success-tx-99999', status: 'SUCCESS' as const, time: '2026-01-29T09:22:11.000Z', fn: 'swap' },
]

export const STATS = [
  { label: 'Transactions Traced', value: 2_847_391 },
  { label: 'Contracts Analyzed', value: 14_203 },
  { label: 'Bugs Found', value: 8_941 },
  { label: 'Gas Saved', value: 192_000_000 },
]
