import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { TrendPoint } from '../lib/expenses'
import { formatCurrency } from '../lib/expenses'

type Props = {
  data: TrendPoint[]
}

export function TrendChart({ data }: Props) {
  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
          <CartesianGrid vertical={false} stroke="#f1f1f4" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={11} stroke="#a1a1aa" />
          <YAxis
            tickLine={false}
            axisLine={false}
            fontSize={11}
            stroke="#a1a1aa"
            width={64}
            tickFormatter={(value: number) => formatCurrency(value)}
          />
          <Tooltip
            formatter={(value) => formatCurrency(Number(value))}
            labelStyle={{ color: '#71717a', fontSize: 12 }}
            contentStyle={{ borderRadius: 8, border: '1px solid #e4e4e7', fontSize: 12 }}
          />
          <Bar dataKey="amount" fill="#18181b" radius={[4, 4, 0, 0]} maxBarSize={40} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
