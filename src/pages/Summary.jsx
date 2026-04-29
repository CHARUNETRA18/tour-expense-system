import { useExpense } from "../context/ExpenseContext";

export default function Summary() {
  const { totalSpent } = useExpense();

  return (
    <div>
      <h2>Summary</h2>
      <div className="card">Total: ₹{totalSpent}</div>
    </div>
  );
}