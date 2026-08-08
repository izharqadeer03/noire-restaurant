export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

/** Two-digit index for editorial numbering: 1 -> "01" */
export function pad(index: number): string {
  return String(index).padStart(2, '0')
}
