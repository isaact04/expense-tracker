<script setup>
import { useTransactionsStore } from '@/stores/transactions'
import { formatMoney } from '@/utils/money'

// Connect this page to the store. `store.transactions` is the shared list.
const store = useTransactionsStore()
</script>

<template>
  <main>
    <!-- 1. Balance: income minus expenses, calculated in the store -->
    <section>
      <p>Balance</p>
      <h1>{{ formatMoney(store.balance) }}</h1>
    </section>

    <!-- 2. Overview: money in vs money out -->
    <section>
      <p>Income: {{ formatMoney(store.totalIncome) }}</p>
      <p>Expenses: {{ formatMoney(store.totalExpense) }}</p>
    </section>

    <!-- 3. Transactions: a plain list for now; grouped by day in Step 4 -->
    <section>
      <h2>Transactions</h2>

      <p v-if="store.transactions.length === 0">No transactions yet</p>

      <ul v-else>
        <li v-for="t in store.transactions" :key="t.id">
          {{ t.date }} · {{ t.category }} · {{ t.note }} ·
          {{ formatMoney(t.type === 'expense' ? -t.amount : t.amount) }}
        </li>
      </ul>
    </section>

    <!-- Opens the add-transaction form (built in Step 5) -->
    <button>+ Add transaction</button>
  </main>
</template>
