import { createContext, ReactNode, useEffect, useState } from "react";

interface Transaction {
  id: string;
  description: string;
  type: 'income' | 'outcome';
  category: string;
  price: number;
  createdAt: string;
}

interface TransactionsContextType {
  transactions: Transaction[];
  fetchTransactions: (query?: string) => Promise<void>;
}

export const TransactionsContext = createContext({} as TransactionsContextType)

interface TransactionsProviderProps {
  children: ReactNode;
}

export function TransactionsProvider({ children }: TransactionsProviderProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  async function fetchTransactions(query?: string) {
    const url = new URL('http://localhost:3000/transactions');

    if (query) {
      url.searchParams.append('q', query);
    }

    const res = await fetch(url);
    const data = await res.json();

    setTransactions(data);
  }

  useEffect(() => {
    fetchTransactions();
  }, [])


  return (<TransactionsContext.Provider value={{ transactions, fetchTransactions }}>
    {children}
  </TransactionsContext.Provider>)
}