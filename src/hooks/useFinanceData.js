import { useMemo } from 'react';

export const useFinanceData = (transactions) => {
  return useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const expenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const categoryMap = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
        return acc;
      }, {});

    const categoryData = Object.keys(categoryMap).map(name => ({
      name,
      value: categoryMap[name]
    }));

    return {
      totalIncome: income,
      totalExpenses: expenses,
      balance: income - expenses,
      categoryData
    };
  }, [transactions]);
};