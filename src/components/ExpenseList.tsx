import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'
import type { Expense } from '../types'
import { formatCurrency, sortByDateDesc } from '../lib/expenses'

type Props = {
  expenses: Expense[]
  onDelete: (id: string) => void
}

export function ExpenseList({ expenses, onDelete }: Props) {
  if (expenses.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-zinc-400">
        Sin gastos en este periodo. Agrega el primero arriba.
      </p>
    )
  }

  return (
    <ul className="divide-y divide-zinc-800">
      {sortByDateDesc(expenses).map((expense) => (
        <li key={expense.id} className="flex items-center gap-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-zinc-100">
              {expense.category}
              {expense.note && <span className="font-normal text-zinc-400"> · {expense.note}</span>}
            </p>
            <p className="text-xs text-zinc-400">
              {format(parseISO(expense.date), "d 'de' MMMM yyyy", { locale: es })}
            </p>
          </div>
          <span className="text-sm font-semibold tabular-nums text-zinc-100">
            {formatCurrency(expense.amount)}
          </span>
          <button
            type="button"
            onClick={() => onDelete(expense.id)}
            aria-label={`Eliminar gasto de ${expense.category}`}
            className="rounded-md px-2 py-1 text-xs text-zinc-400 transition hover:bg-red-950 hover:text-red-400"
          >
            Eliminar
          </button>
        </li>
      ))}
    </ul>
  )
}
