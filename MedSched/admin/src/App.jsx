import React, { useContext, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import { AdminContext } from "./context/AdminContext";
import { DoctorContext } from "./context/DoctorContext";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";

import AllAppointments from "./pages/Admin/AllAppointments";
import AddDoctor from "./pages/Admin/AddDoctor";
import DoctorsList from "./pages/Admin/DoctorsList";
import Dashboard from "./pages/Admin/Dashboard";

import DoctorDashboard from "./pages/Doctor/DoctorDashboard";
import DoctorAppointments from "./pages/Doctor/DoctorAppointments";
import DoctorProfile from "./pages/Doctor/DoctorProfile";

const App = () => {
  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);
  const navigate = useNavigate();

  // Redirect to login if neither token exists
  useEffect(() => {
    if (!aToken && !dToken) {
      navigate("/");
    }
  }, [aToken, dToken, navigate]);

  // When user is logged in
  if (aToken || dToken) {
    return (
      <div className="bg-[#F8f9FD] min-h-screen">
        <ToastContainer />
        <Navbar />
        <div className="flex items-start">
          <Sidebar />
          <div className="flex-grow p-4">
            <Routes>
              {/* Admin Routes */}
              <Route path="/admin-dashboard" element={<Dashboard />} />
              <Route path="/all-appointments" element={<AllAppointments />} />
              <Route path="/add-doctor" element={<AddDoctor />} />
              <Route path="/doctor-list" element={<DoctorsList />} />

              {/* Doctor Routes */}
              <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
              <Route path="/doctor-appointments" element={<DoctorAppointments />} />
              <Route path="/doctor-profile" element={<DoctorProfile />} />
            </Routes>
          </div>
        </div>
      </div>
    );
  }

  // When user is not logged in
  return (
    <>
      <Routes>
        <Route path="/*" element={<Login />} />
      </Routes>
      <ToastContainer />
    </>
  );
};

export default App;
