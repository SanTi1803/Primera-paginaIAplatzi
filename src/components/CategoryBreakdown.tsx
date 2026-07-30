import type { CategoryTotal } from '../lib/expenses'
import { formatCurrency } from '../lib/expenses'

type Props = {
  totals: CategoryTotal[]
  grandTotal: number
}

export function CategoryBreakdown({ totals, grandTotal }: Props) {
  if (totals.length === 0) {
    return <p className="py-6 text-center text-sm text-zinc-400">Aún no hay datos por categoría.</p>
  }

  return (
    <ul className="flex flex-col gap-3">
      {totals.map(({ category, amount }) => {
        const share = grandTotal > 0 ? (amount / grandTotal) * 100 : 0
        return (
          <li key={category} className="flex flex-col gap-1">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-600">{category}</span>
              <span className="font-medium tabular-nums text-zinc-900">
                {formatCurrency(amount)}
                <span className="ml-2 text-xs text-zinc-400">{share.toFixed(0)}%</span>
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-zinc-100">
              <div className="h-1.5 rounded-full bg-zinc-900" style={{ width: `${share}%` }} />
            </div>
          </li>
        )
      })}
    </ul>
  )
}
