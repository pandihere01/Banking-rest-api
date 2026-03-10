import React, { useEffect, useState } from "react";
import API from "../Services/api";
import StatsCard from "./StatsCard";
import UserTable from "./UserTable";
import "../Styles/Admin/adminDashboard.css";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/api/admin/dashboard")
      .then(res => setStats(res.data))
      .catch(err => console.error(err));

    API.get("/api/admin/users")
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!stats) return <p className="loading">Loading dashboard...</p>;

  return (
    <div className="admin-dashboard">
      {/* 🔷 Header */}
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>

        <button
          className="switch-btn"
          onClick={() => {
             localStorage.removeItem("token");
             navigate("/login");
             }}
        >
          👤 Logout
        </button>
      </div>

      {/* 🔢 Stats */}
      <div className="stats-grid">
        <StatsCard title="Total Users" value={stats.totalUsers} color="blue" />
        <StatsCard title="Total Accounts" value={stats.totalAccounts} color="green" />
        <StatsCard title="Transactions" value={stats.totalTransactions} color="orange"  onClick={() => navigate("/admin/transactions")}/>
        <StatsCard title="Total Balance" value={`₹ ${stats.totalBalance}`} color="purple" />
      </div>

      {/* 👥 Users */}
      <UserTable users={users} />
    </div>
  );
};

export default AdminDashboard;
