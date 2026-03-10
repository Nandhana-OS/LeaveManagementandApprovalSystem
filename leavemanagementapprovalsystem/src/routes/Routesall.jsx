
import Login from "../pages/login";
import { Routes, Route } from "react-router-dom";
import ManagerDashboard from "../pages/ManagerDashboard";
import EmployeeDashboardDashboard from "../pages/EmployeeDashboard";
import EmployeeDashboard from "../pages/EmployeeDashboard";
import AdminDashboard from "../pages/AdminDashboard";

const Routesall = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/admin" element={<AdminDashboard/>} />
      <Route path="/manager" element={<ManagerDashboard/>} />
      <Route path="/employee" element={<EmployeeDashboard/>} />

    </Routes>
  );
};

export default Routesall;