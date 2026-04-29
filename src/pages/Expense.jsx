import { useState } from "react";
import { useExpense } from "../context/ExpenseContext";

export default function Expense() {
  const { addExpense, expenses } = useExpense();

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [image, setImage] = useState(null);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  const add = () => {
    if (!name || !amount) return;

    addExpense({
      name,
      amount,
      date: new Date().toLocaleString(),
      image,
    });

    setName("");
    setAmount("");
    setImage(null);
  };

  return (
    <div>
      <h2>Add Expense</h2>

      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <input type="file" onChange={handleImage} />

      <button onClick={add}>Add</button>

      <h3>Expense List</h3>

      {expenses.map((e, i) => (
        <div key={i} className="card">
          <b>{e.name}</b> — ₹{e.amount}
          <div>{e.date}</div>

          {e.image && <img src={e.image} width="80" />}
        </div>
      ))}
    </div>
  );
}