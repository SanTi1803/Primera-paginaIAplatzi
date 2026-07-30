import { useMemo, useState } from 'react'
import { ExpenseForm } from './components/ExpenseForm'
import { ExpenseList } from './components/ExpenseList'
import { TrendChart } from './components/TrendChart'
import { CategoryBreakdown } from './components/CategoryBreakdown'
import { DataActions } from './components/DataActions'
import { useLocalStorage } from './hooks/useLocalStorage'
import {
  PERIOD_LABELS,
  filterByPeriod,
  formatCurrency,
  periodLabel,
  total,
  totalsByCategory,
  trend,
} from './lib/expenses'
import type { Expense, Period } from './types'

const STORAGE_KEY = 'gastos-app:expenses'
const PERIODS: Period[] = ['day', 'week', 'month']

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-zinc-100 bg-white p-5 shadow-sm ${className}`}>
      {children}
    </section>
  )
}

export default function App() {
  const [expenses, setExpenses, clearExpenses] = useLocalStorage<Expense[]>(STORAGE_KEY, [])
  const [period, setPeriod] = useState<Period>('day')

  const periodExpenses = useMemo(() => filterByPeriod(expenses, period), [expenses, period])
  const periodTotal = total(periodExpenses)
  const categoryTotals = useMemo(() => totalsByCategory(periodExpenses), [periodExpenses])
  const trendData = useMemo(() => trend(expenses, period), [expenses, period])

  const addExpense = (expense: Expense) => setExpenses((current) => [expense, ...current])
  const deleteExpense = (id: string) =>
    setExpenses((current) => current.filter((expense) => expense.id !== id))

  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-5 px-4 py-8 sm:py-12">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Mis gastos</h1>
          <p className="text-sm text-zinc-500">
            Registro local en tu navegador, sin cuentas ni base de datos.
          </p>
        </div>
        <div className="flex rounded-lg border border-zinc-200 bg-white p-0.5">
          {PERIODS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setPeriod(option)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                period === option ? 'bg-zinc-900 text-white' : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              {PERIOD_LABELS[option]}
            </button>
          ))}
        </div>
      </header>

      <Card>
        <ExpenseForm onAdd={addExpense} />
      </Card>

      <div className="grid gap-5 sm:grid-cols-3">
        <Card>
          <p className="text-xs uppercase tracking-wide text-zinc-400">Total {PERIOD_LABELS[period]}</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900">
            {formatCurrency(periodTotal)}
          </p>
          <p className="mt-1 text-xs capitalize text-zinc-400">{periodLabel(period)}</p>
        </Card>
        <Card>
          <p className="text-xs uppercase tracking-wide text-zinc-400">Registros</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900">{periodExpenses.length}</p>
          <p className="mt-1 text-xs text-zinc-400">{expenses.length} en total</p>
        </Card>
        <Card>
          <p className="text-xs uppercase tracking-wide text-zinc-400">Promedio por registro</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900">
            {formatCurrency(periodExpenses.length > 0 ? periodTotal / periodExpenses.length : 0)}
          </p>
          <p className="mt-1 text-xs text-zinc-400">En el periodo actual</p>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-[3fr_2fr]">
        <Card>
          <h2 className="mb-3 text-sm font-medium text-zinc-900">Tendencia</h2>
          <TrendChart data={trendData} />
        </Card>
        <Card>
          <h2 className="mb-3 text-sm font-medium text-zinc-900">Por categoría</h2>
          <CategoryBreakdown totals={categoryTotals} grandTotal={periodTotal} />
        </Card>
      </div>

      <Card>
        <h2 className="text-sm font-medium text-zinc-900">Gastos del periodo</h2>
        <ExpenseList expenses={periodExpenses} onDelete={deleteExpense} />
      </Card>

      <Card>
        <h2 className="mb-3 text-sm font-medium text-zinc-900">Datos</h2>
        <DataActions expenses={expenses} onImport={setExpenses} onClear={clearExpenses} />
      </Card>
    </main>
  )
}
