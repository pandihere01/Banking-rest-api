import "../../Styles/User/transaction.css";
import React , {useState , useEffect} from "react";
import API from "../../Services/api";

const Transaction = () => {

  const [transactions, setTransactions] = useState([]);

   useEffect(() => {
    API.get("/api/user/transactions")
      .then((res) => setTransactions(res.data))
      .catch((err) => console.error(err));
    }, []);

  return (
    <div className="transactions-container">
      <h2>Transaction History</h2>

      <table className="transactions-table">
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
              <td colSpan="4">No transactions found</td>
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
  );
};

export default Transaction;