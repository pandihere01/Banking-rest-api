
import "../../Styles/User/userDashboard.css";

import React from "react";
import { Outlet, useNavigate } from "react-router-dom";

const UserDashBoard = () =>{
  const navigate = useNavigate();
  return(
    <div className="dashboard-container">
      {/* side bar */ }
      <aside className="sidebar">
        <h2 className="logo"> Cric Bank</h2>
        <ul>
          <li onClick={() => navigate("/user/dashboard")}>Dashboard</li>
          <li onClick={() => navigate("/user/dashboard/transactions")}>Transactions</li>
          <li onClick={() => navigate("/user/dashboard/transfer")}>Transfer Money</li>
          <li onClick={() => navigate("/user/dashboard/profile")}>Profile</li>
          {/* <li onClick={() => navigate("/login")} className="logout">Logout</li>    */}
          <li
             className="logout"
             onClick={() => {
             localStorage.removeItem("token");
             navigate("/login");
             }}
            >
            Logout
           </li>
        </ul>
      </aside>
      
      {/* RIGHT SIDE (THIS WAS WHITE) */}
      <div style={{ flex: 1, padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  )
}

export default UserDashBoard;