import { createContext, useContext, useEffect, useState } from "react";

const ExpenseContext = createContext();

export const useExpense = () => useContext(ExpenseContext);

export default function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const totalCash = 10000;

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (data) => {
    setExpenses((prev) => [...prev, data]);
  };

  const totalSpent = expenses.reduce((a, b) => a + Number(b.amount), 0);
  const remaining = totalCash - totalSpent;

  return (
    <ExpenseContext.Provider
      value={{ expenses, addExpense, totalSpent, remaining, totalCash }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}