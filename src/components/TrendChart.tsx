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
          <CartesianGrid vertical={false} stroke="#27272a" />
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
            labelStyle={{ color: '#a1a1aa', fontSize: 12 }}
            itemStyle={{ color: '#fafafa' }}
            contentStyle={{
              backgroundColor: '#18181b',
              borderRadius: 8,
              border: '1px solid #3f3f46',
              fontSize: 12,
            }}
          />
          <Bar dataKey="amount" fill="#fafafa" radius={[4, 4, 0, 0]} maxBarSize={40} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
