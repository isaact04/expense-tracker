// One place that decides how money looks across the whole app.
// Change 'USD' to your currency (e.g. 'SGD', 'EUR') and every amount updates.
const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

// formatMoney(3000)  -> "$3,000.00"
// formatMoney(-12.5) -> "-$12.50"
export function formatMoney(amount) {
  return formatter.format(amount)
}
