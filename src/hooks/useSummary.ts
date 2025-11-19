import { useEffect, useState } from "react";
import { api } from "../lib/axios";

interface SummaryResponse {
  income: number;
  outcome: number;
  total: number;
}

export function useSummary() {
  const [summary, setSummary] = useState<SummaryResponse>({
    income: 0,
    outcome: 0,
    total: 0
  });

  useEffect(() => {
    async function fetchSummary() {
      const summaryData = await calculateSummary();
      setSummary(summaryData);
    }

    fetchSummary();
  }, []);

  return summary;
}

async function calculateSummary() {

  const response = await api.get<SummaryResponse>('/transactions/summary')

  const summary = { ...response.data };

  if (!summary) {
    return {
      income: 0,
      outcome: 0,
      total: 0
    }
  }

  return summary;
}