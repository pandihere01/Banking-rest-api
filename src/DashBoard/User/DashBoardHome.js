// src/DashBoard/User/DashboardHome.js
import React, { useEffect, useState } from "react";
import "../../Styles/User/dashboardhome.css";
import API from "../../Services/api";

const DashboardHome = () => {
  const [data, setData] = useState(null);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    API.get("/api/user/dashboard")
      .then(res => setData(res.data))
      .catch(err => console.error("Dashboard API error:", err));

    API.get("/api/user/transactions")
      .then(res => setTransactions(res.data.slice(0, 5)))
      .catch(err => console.error("Transaction API error:", err));
  }, []);

  if (!data) return <h3>Loading...</h3>;

  return (
    <div>
      <h1>Welcome {data.username} 👋</h1>

      {/* Refresh
      <button
        onClick={() => {
          API.get("/api/user/dashboard").then(res => setData(res.data));
          API.get("/api/user/transactions").then(res =>
            setTransactions(res.data.slice(0, 5))
          );
        }}
      >
        Refresh
      </button> */}

      {/* ACCOUNT CARDS  - /* here we used for account cards*/} 
      <div className="card-container">
        <div className="card" >
          <h3>Account Balance</h3>
          <p>₹ {data.balance}</p>
        </div>
        <div className="card">
          <h3>Account Type</h3>
          <p>{data.accountType}</p>
        </div>
        <div className="card">
          <h3>Status</h3>
          <p className="active-status">{data.status}</p>
        </div>
      </div>

      {/* RECENT TRANSACTIONS */}
      <div className="transactions">
        <h2>Recent Transactions</h2>

        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Type</th>
              <th>Amount</th>
            </tr>
          </thead>

          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan="4">No recent transactions</td>
              </tr>
            ) : (
              transactions.map((tx, index) => (
                <tr key={index}>
                  <td>{new Date(tx.transactionDate).toLocaleString()}</td>
                  <td>{tx.description}</td>
                  <td className={tx.type === "CREDIT" ? "credit" : "debit"}>
                    {tx.type}
                  </td>
                  <td>₹ {tx.amount}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DashboardHome;
