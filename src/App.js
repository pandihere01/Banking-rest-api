
import React from "react";
import { BrowserRouter ,Routes, Route} from "react-router-dom";
import Register from "./Components/Register";
import Login from "./Components/Login";
import ProtectedRoute from "./Route/ProtectedRoute";
import TransferMoney from "./DashBoard/User/TransferMoney";
import Profile from "./DashBoard/User/Profile";
import Transaction from "./DashBoard/User/Transaction";
import UserDashBoard from "./DashBoard/User/UserDashBoard";
import DashboardHome from "./DashBoard/User/DashBoardHome";
import AdminDashboard from "./Admin/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/user/dashboard" element={<ProtectedRoute allowedRole="USER"> <UserDashBoard /></ProtectedRoute>}>
          <Route index element={<DashboardHome />} />   // default content
          <Route path="home" element={<DashboardHome />} />
          <Route path="transactions" element={<Transaction />} />
          <Route path="transfer" element={<TransferMoney />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
