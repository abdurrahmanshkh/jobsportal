/**
 * Utility functions for formatting salaries consistently and compactly across hireAIble.
 */

export function getCurrencySymbol(currency?: string): string {
  if (!currency || currency.toUpperCase() === "INR" || currency === "₹") {
    return "₹"
  }
  if (currency.toUpperCase() === "USD" || currency === "$") {
    return "$"
  }
  if (currency.toUpperCase() === "EUR" || currency === "€") {
    return "€"
  }
  if (currency.toUpperCase() === "GBP" || currency === "£") {
    return "£"
  }
  return `${currency} `
}

/**
 * Converts a number to a compact 'K' representation.
 * e.g.:
 * 50000 -> "50K"
 * 33333 -> "33.3K"
 * 33000 -> "33K"
 * 125000 -> "125K"
 * 800 -> "800"
 */
export function formatCompactNumber(amount: number): string {
  if (amount >= 1000) {
    const k = amount / 1000
    // If it's a whole thousand (e.g. 50, 33), show without decimal
    if (k % 1 === 0) {
      return `${k}K`
    }
    // If it has decimals (e.g. 33.333), format to 1 decimal place without trailing .0
    const formatted = k.toFixed(1).replace(/\.0$/, "")
    return `${formatted}K`
  }
  return amount.toLocaleString("en-IN")
}

export interface FormatSalaryOptions {
  compact?: boolean
  period?: "mo" | "month"
}

/**
 * Formats a salary object into a display string.
 * Supports compact mode (e.g. "₹33.3K - 50K/mo") and full mode (e.g. "₹33,333 - 50,000/month").
 */
export function formatSalaryDisplay(
  salary?: { min?: number | null; max?: number | null; currency?: string } | null,
  options: FormatSalaryOptions = { compact: true, period: "mo" }
): string | null {
  if (!salary || (!salary.min && !salary.max)) {
    return null
  }

  const symbol = getCurrencySymbol(salary.currency)
  const isCompact = options.compact !== false
  const suffix = options.period === "month" ? "/month" : "/mo"

  const fmt = (num: number) =>
    isCompact ? formatCompactNumber(num) : num.toLocaleString("en-IN")

  const { min, max } = salary

  if (min && max) {
    if (min === max) {
      return `${symbol}${fmt(min)}${suffix}`
    }
    // If both min & max, in compact mode: e.g. "₹33.3K - 50K/mo"
    return `${symbol}${fmt(min)} - ${fmt(max)}${suffix}`
  }

  if (min) {
    return `${symbol}${fmt(min)}+${suffix}`
  }

  if (max) {
    return `Up to ${symbol}${fmt(max)}${suffix}`
  }

  return null
}

/**
 * Returns the exact full readable string for tooltips (e.g. "₹33,333 - ₹50,000 / month")
 */
export function formatSalaryTooltip(
  salary?: { min?: number | null; max?: number | null; currency?: string } | null
): string | undefined {
  if (!salary || (!salary.min && !salary.max)) {
    return undefined
  }

  const symbol = getCurrencySymbol(salary.currency)
  const { min, max } = salary

  if (min && max) {
    if (min === max) {
      return `${symbol}${min.toLocaleString("en-IN")} / month`
    }
    return `${symbol}${min.toLocaleString("en-IN")} - ${symbol}${max.toLocaleString("en-IN")} / month`
  }

  if (min) {
    return `${symbol}${min.toLocaleString("en-IN")}+ / month`
  }

  if (max) {
    return `Up to ${symbol}${max.toLocaleString("en-IN")} / month`
  }

  return undefined
}
