import { useExpense } from "../context/ExpenseContext";

export default function Dashboard() {
  const { totalCash, totalSpent, remaining } = useExpense();

  return (
    <div>
      <h2>Dashboard</h2>

      <div className="grid">
        <div className="stat">
          <h4>Total Cash</h4>
          <p>₹{totalCash}</p>
        </div>

        <div className="stat">
          <h4>Total Spent</h4>   {/* ✅ CHANGED HERE */}
          <p>₹{totalSpent}</p>
        </div>

        <div className="stat">
          <h4>Remaining</h4>
          <p>₹{remaining}</p>
        </div>
      </div>
    </div>
  );
}