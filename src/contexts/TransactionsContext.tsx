import { createContext, ReactNode, useEffect, useState } from "react";
import { api } from "../lib/axios";

interface Transaction {
  id: string;
  description: string;
  type: 'income' | 'outcome';
  category: {
    id: number;
    name: string;
  }
  price: number;
  createdAt: string;
}

interface TransactionsResponse {
  transactions: Transaction[];
}

interface CreateTransactionInput {
  description: string;
  price: number;
  category: {
    id: number;
    name: string;
  }
  type: 'income' | 'outcome';
}

interface TransactionsContextType {
  transactions: Transaction[];
  fetchTransactions: (query?: string) => Promise<void>;
  createTransaction: (newTransaction: CreateTransactionInput) => Promise<void>;
}

export const TransactionsContext = createContext({} as TransactionsContextType)

interface TransactionsProviderProps {
  children: ReactNode;
}

export function TransactionsProvider({ children }: TransactionsProviderProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  async function fetchTransactions(query?: string) {
    const response = await api.get<TransactionsResponse>('/transactions', {
      params: {
        q: query,
        _sort: 'createdAt',
        _order: 'desc'
      }
    });

    const { transactions } = response.data;

    setTransactions(transactions);
  }

  async function createTransaction(newTransaction: CreateTransactionInput) {
    const { description, category, price, type } = newTransaction;

    const response = await api.post('/transactions', {
      description,
      category,
      price,
      type,
      createdAt: new Date(),
    });

    setTransactions((state) => [response.data, ...state]);
  }

  useEffect(() => {
    fetchTransactions();
  }, [])


  return (<TransactionsContext.Provider value={{ transactions, fetchTransactions, createTransaction }}>
    {children}
  </TransactionsContext.Provider>)
}