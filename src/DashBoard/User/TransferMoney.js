import React, { useState } from "react";
import API from "../../Services/api";
import "../../Styles/User/transfermoney.css";

const TransferMoney = () => {
  const [toAccountNumber, setToAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  const handleTransfer = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await API.post("/api/user/transfer", {
        toAccountNumber,
        amount: Number(amount),
      });

      setMessage("✅ Transfer successful");
      setToAccountNumber("");
      setAmount("");
    } catch (err) {
      setMessage(
        err.response?.data || "❌ Transfer failed. Try again."
      );
    }
  };

  return (
    <div className="transfer-container">
      <h2>💸 Transfer Money</h2>

      <form className="transfer-form" onSubmit={handleTransfer}>
        <label>To Account Number</label>
        <input
          type="text"
          value={toAccountNumber}
          onChange={(e) => setToAccountNumber(e.target.value)}
          placeholder="Enter account number"
          required
        />

        <label>Amount</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          required
        />

        <button type="submit">Transfer</button>
      </form>

      {message && <p className="transfer-message">{message}</p>}
    </div>
  );
};

export default TransferMoney;
