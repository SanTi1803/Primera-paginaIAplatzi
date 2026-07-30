import { useRef, useState } from 'react'
import type { Expense } from '../types'
import { download, parseExpensesJSON, toCSV, todayISO } from '../lib/expenses'

type Props = {
  expenses: Expense[]
  onImport: (expenses: Expense[]) => void
  onClear: () => void
}

const buttonClass =
  'rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-100 hover:text-zinc-100'

export function DataActions({ expenses, onImport, onClear }: Props) {
  const fileInput = useRef<HTMLInputElement>(null)
  const [error, setError] = useState('')

  const importFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    try {
      onImport(parseExpensesJSON(await file.text()))
      setError('')
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo leer el archivo.')
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className={buttonClass}
          onClick={() =>
            download(`gastos-${todayISO()}.json`, JSON.stringify(expenses, null, 2), 'application/json')
          }
        >
          Exportar JSON
        </button>
        <button
          type="button"
          className={buttonClass}
          onClick={() => download(`gastos-${todayISO()}.csv`, toCSV(expenses), 'text/csv')}
        >
          Exportar CSV
        </button>
        <button type="button" className={buttonClass} onClick={() => fileInput.current?.click()}>
          Importar JSON
        </button>
        <button
          type="button"
          className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-red-500 hover:text-red-400"
          onClick={() => {
            if (window.confirm('¿Borrar todos los gastos guardados?')) onClear()
          }}
        >
          Borrar todo
        </button>
        <input
          ref={fileInput}
          type="file"
          accept="application/json"
          onChange={importFile}
          className="hidden"
        />
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  )
}
