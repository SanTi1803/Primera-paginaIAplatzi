import { useState } from 'react'
import { CATEGORIES, type Category, type Expense } from '../types'
import { createId, todayISO } from '../lib/expenses'

type Props = {
  onAdd: (expense: Expense) => void
}

export function ExpenseForm({ onAdd }: Props) {
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(todayISO())
  const [category, setCategory] = useState<Category>('Comida')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const parsed = Number(amount.replace(',', '.'))
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setError('Ingresa un monto mayor a 0.')
      return
    }
    if (!date) {
      setError('Selecciona una fecha.')
      return
    }
    setError('')
    onAdd({ id: createId(), date, amount: parsed, category, note: note.trim() })
    setAmount('')
    setNote('')
  }

  return (
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-[1fr_auto]">
      <div className="grid gap-3 sm:grid-cols-4">
        <label className="flex flex-col gap-1 text-sm text-zinc-400">
          Monto
          <input
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            inputMode="decimal"
            placeholder="0"
            aria-label="Monto"
            className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-base text-zinc-100 outline-none focus:border-zinc-100"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-zinc-400">
          Fecha
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            aria-label="Fecha"
            className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-base text-zinc-100 outline-none focus:border-zinc-100"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-zinc-400">
          Categoría
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value as Category)}
            aria-label="Categoría"
            className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-base text-zinc-100 outline-none focus:border-zinc-100"
          >
            {CATEGORIES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm text-zinc-400">
          Nota
          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Opcional"
            aria-label="Nota"
            className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-base text-zinc-100 outline-none focus:border-zinc-100"
          />
        </label>
      </div>
      <div className="flex items-end">
        <button
          type="submit"
          className="w-full rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-900 transition hover:bg-white sm:w-auto"
        >
          Agregar gasto
        </button>
      </div>
      {error && <p className="text-sm text-red-400 sm:col-span-2">{error}</p>}
    </form>
  )
}
