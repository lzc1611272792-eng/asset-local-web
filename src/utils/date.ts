export function formatDate(value: string) {
  if (!value) return '--'
  return new Intl.DateTimeFormat('zh-CN').format(new Date(value))
}

export function getMonthDifference(from: string, to = new Date().toISOString()) {
  const start = new Date(from)
  const end = new Date(to)
  const years = end.getFullYear() - start.getFullYear()
  const months = end.getMonth() - start.getMonth()
  const total = years * 12 + months
  return Math.max(total, 0)
}

export function formatHoldingMonths(months: number) {
  const years = Math.floor(months / 12)
  const rest = months % 12
  if (years <= 0) return `${rest} 个月`
  if (rest <= 0) return `${years} 年`
  return `${years} 年 ${rest} 个月`
}
