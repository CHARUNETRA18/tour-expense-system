import { useExpense } from "../context/ExpenseContext";

export default function Dashboard() {
  const { totalCash, totalSpent, remaining } = useExpense();

  return (
    <div>
      <h2>Dashboard</h2>

      <div className="grid">
        <div className="stat">
          <h4>Total Cash</h4>
          ₹{totalCash}
        </div>

        <div className="stat">
          <h4>Expenses</h4>
          ₹{totalSpent}
        </div>

        <div className="stat">
          <h4>Remaining</h4>
          ₹{remaining}
        </div>
      </div>
    </div>
  );
}