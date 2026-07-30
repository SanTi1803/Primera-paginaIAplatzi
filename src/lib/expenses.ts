import {
  eachDayOfInterval,
  eachMonthOfInterval,
  eachWeekOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  parseISO,
  startOfMonth,
  startOfWeek,
  subDays,
  subMonths,
  subWeeks,
} from 'date-fns'
import { es } from 'date-fns/locale'
import { CATEGORIES, type Category, type Expense, type Period } from '../types'

export const PERIOD_LABELS: Record<Period, string> = {
  day: 'Diario',
  week: 'Semanal',
  month: 'Mensual',
}

const WEEK_OPTIONS = { weekStartsOn: 1 } as const

export function todayISO(): string {
  return format(new Date(), 'yyyy-MM-dd')
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(amount)
}

/** Intervalo del periodo actual (hoy, esta semana o este mes). */
export function currentInterval(period: Period, reference = new Date()) {
  if (period === 'day') {
    const start = new Date(reference)
    start.setHours(0, 0, 0, 0)
    const end = new Date(reference)
    end.setHours(23, 59, 59, 999)
    return { start, end }
  }
  if (period === 'week') {
    return {
      start: startOfWeek(reference, WEEK_OPTIONS),
      end: endOfWeek(reference, WEEK_OPTIONS),
    }
  }
  return { start: startOfMonth(reference), end: endOfMonth(reference) }
}

export function periodLabel(period: Period, reference = new Date()): string {
  const { start, end } = currentInterval(period, reference)
  if (period === 'day') return format(start, "EEEE d 'de' MMMM", { locale: es })
  if (period === 'week') {
    return `${format(start, 'd MMM', { locale: es })} – ${format(end, 'd MMM', { locale: es })}`
  }
  return format(start, 'MMMM yyyy', { locale: es })
}

export function isInInterval(expense: Expense, start: Date, end: Date): boolean {
  const date = parseISO(expense.date)
  return date >= start && date <= end
}

export function filterByPeriod(expenses: Expense[], period: Period, reference = new Date()): Expense[] {
  const { start, end } = currentInterval(period, reference)
  return expenses.filter((expense) => isInInterval(expense, start, end))
}

export function total(expenses: Expense[]): number {
  return expenses.reduce((sum, expense) => sum + expense.amount, 0)
}

export function sortByDateDesc(expenses: Expense[]): Expense[] {
  return [...expenses].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
}

export type CategoryTotal = { category: Category; amount: number }

export function totalsByCategory(expenses: Expense[]): CategoryTotal[] {
  return CATEGORIES.map((category) => ({
    category,
    amount: total(expenses.filter((expense) => expense.category === category)),
  }))
    .filter((entry) => entry.amount > 0)
    .sort((a, b) => b.amount - a.amount)
}

export type TrendPoint = { label: string; amount: number }

/** Serie de los últimos buckets del periodo elegido, para la gráfica de tendencia. */
export function trend(expenses: Expense[], period: Period, buckets = 7, reference = new Date()): TrendPoint[] {
  if (period === 'day') {
    return eachDayOfInterval({ start: subDays(reference, buckets - 1), end: reference }).map((day) => ({
      label: format(day, 'd MMM', { locale: es }),
      amount: total(filterByPeriod(expenses, 'day', day)),
    }))
  }
  if (period === 'week') {
    return eachWeekOfInterval(
      { start: subWeeks(reference, buckets - 1), end: reference },
      WEEK_OPTIONS,
    ).map((week) => ({
      label: format(week, "'sem' d MMM", { locale: es }),
      amount: total(filterByPeriod(expenses, 'week', week)),
    }))
  }
  return eachMonthOfInterval({ start: subMonths(reference, buckets - 1), end: reference }).map((month) => ({
    label: format(month, 'MMM yy', { locale: es }),
    amount: total(filterByPeriod(expenses, 'month', month)),
  }))
}

export function createId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function toCSV(expenses: Expense[]): string {
  const escape = (value: string) => `"${value.replace(/"/g, '""')}"`
  const rows = sortByDateDesc(expenses).map((expense) =>
    [expense.date, String(expense.amount), expense.category, expense.note].map(escape).join(','),
  )
  return ['fecha,monto,categoria,nota', ...rows].join('\n')
}

export function isExpense(value: unknown): value is Expense {
  if (typeof value !== 'object' || value === null) return false
  const candidate = value as Record<string, unknown>
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.date === 'string' &&
    typeof candidate.amount === 'number' &&
    typeof candidate.category === 'string' &&
    CATEGORIES.includes(candidate.category as Category) &&
    typeof candidate.note === 'string'
  )
}

export function parseExpensesJSON(raw: string): Expense[] {
  const parsed: unknown = JSON.parse(raw)
  if (!Array.isArray(parsed)) throw new Error('El archivo debe contener una lista de gastos.')
  const expenses = parsed.filter(isExpense)
  if (expenses.length !== parsed.length) throw new Error('Algunos registros del archivo no son válidos.')
  return expenses
}

export function download(filename: string, content: string, type: string): void {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
