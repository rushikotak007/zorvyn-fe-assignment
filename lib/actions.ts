import transactionsData from "@/data/transactions.json";
import type { Transaction } from "@/lib/types";

// Simulate network latency
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchTransactions(): Promise<Transaction[]> {
  await delay(600);
  return transactionsData.transactions as Transaction[];
}

export async function addTransaction(
  txn: Omit<Transaction, "id">
): Promise<Transaction> {
  await delay(400);
  const newTxn: Transaction = {
    ...txn,
    id: `TXN${String(Date.now()).slice(-6)}`,
  };
  return newTxn;
}

export async function updateTransaction(
  txn: Transaction
): Promise<Transaction> {
  await delay(400);
  return txn;
}

export async function deleteTransaction(id: string): Promise<string> {
  await delay(300);
  return id;
}
