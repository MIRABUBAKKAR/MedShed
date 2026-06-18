import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Contact from "./Pages/Contact";
import MyAppointments from "./Pages/MyAppointments";
import MyProfile from "./Pages/MyProfile";
import About from "./Pages/About";
import Login from "./Pages/Login";
import Appointment from "./Pages/Appointment";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer";
import Doctors from "./Pages/Doctors";
import { ToastContainer } from "react-toastify";
const App = () => {
  return (
    <div className="mx-4 sm:mx-[10%]">
      <ToastContainer />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctors/:speciality" element={<Doctors />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/my-profile" element={<MyProfile />} />
        <Route path="/my-appointments" element={<MyAppointments />} />
        <Route path="/appointment/:docId" element={<Appointment />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
