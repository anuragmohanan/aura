export function formatINR(value: number, opts?: { compact?: boolean }): string {
  if (!isFinite(value)) return "—";
  const abs = Math.abs(value);
  if (opts?.compact) {
    if (abs >= 1e7) return `₹${(value / 1e7).toFixed(2)} Cr`;
    if (abs >= 1e5) return `₹${(value / 1e5).toFixed(2)} L`;
    if (abs >= 1e3) return `₹${(value / 1e3).toFixed(1)}k`;
    return `₹${value.toFixed(0)}`;
  }
  return `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(
    value
  )}`;
}

export function formatPct(value: number, digits = 1): string {
  if (!isFinite(value)) return "—";
  return `${value.toFixed(digits)}%`;
}

export function pluralize(n: number, sing: string, plur?: string): string {
  return n === 1 ? sing : plur || `${sing}s`;
}

export function joinList(items: string[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}
