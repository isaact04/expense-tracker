import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

// One store = one place where all transaction data lives.
// Any component can call useTransactionsStore() and get the SAME data.
export const useTransactionsStore = defineStore('transactions', () => {
  // State: the list of transactions.
  // `ref` makes it reactive: when the array changes, every page showing it updates.
  //
  // Each transaction has:
  //   id       - unique, so Vue can track each row (and we can delete by id later)
  //   type     - 'income' or 'expense'
  //   amount   - always a POSITIVE number; `type` decides if it adds or subtracts
  //   category - e.g. 'Food & Drink', 'Salary'
  //   date     - 'YYYY-MM-DD' string (sorts correctly as plain text)
  //   note     - optional short description
  const transactions = ref([
    { id: 1, type: 'income', amount: 3000, category: 'Salary', date: '2026-12-01', note: 'December salary' },
    { id: 2, type: 'expense', amount: 1200, category: 'Housing', date: '2026-12-01', note: 'Rent' },
    { id: 3, type: 'expense', amount: 12.5, category: 'Food & Drink', date: '2026-12-03', note: 'Lunch' },
    { id: 4, type: 'expense', amount: 45, category: 'Transport', date: '2026-12-05', note: 'Top up transit card' },
    { id: 5, type: 'expense', amount: 89.9, category: 'Shopping', date: '2026-12-07', note: 'New shoes' },
    { id: 6, type: 'income', amount: 150, category: 'Gifts', date: '2026-12-08', note: 'Birthday money' },
  ])

  // Computed values: numbers DERIVED from the list, never stored separately.
  // Vue re-calculates them automatically whenever `transactions` changes.
  // (Inside <script>, a ref's value is read with `.value`.)

  // Add up every income amount.
  const totalIncome = computed(() =>
    transactions.value
      .filter((t) => t.type === 'income') // keep only income
      .reduce((sum, t) => sum + t.amount, 0), // add them up, starting from 0
  )

  // Same idea for expenses.
  const totalExpense = computed(() =>
    transactions.value
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0),
  )

  // A computed value can use other computed values.
  const balance = computed(() => totalIncome.value - totalExpense.value)

  // Whatever we return is what components can use.
  return { transactions, totalIncome, totalExpense, balance }
})
