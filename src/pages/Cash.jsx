import { useExpense } from "../context/ExpenseContext";

export default function Cash() {
  const { totalCash, totalSpent, remaining, expenses } = useExpense();

  return (
    <div>
      <h2>Cash Tracking</h2>

      <div className="card">
        <p><b>Total Cash Given:</b> ₹{totalCash}</p>
        <p><b>Total Spent:</b> ₹{totalSpent}</p>
        <p><b>Remaining Cash:</b> ₹{remaining}</p>
      </div>

      <h3 style={{ marginTop: "20px" }}>Expense Breakdown</h3>

      {expenses.map((e, i) => (
        <div key={i} className="card">
          <b>{e.name}</b> — ₹{e.amount}
          <div>{e.date}</div>
        </div>
      ))}
    </div>
  );
}