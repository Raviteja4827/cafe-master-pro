import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./index.css";

// Pages
import Home from "./Home"; // 👈 ADD THIS
import AdminLogin from "./AdminLogin";
import WaitersLogin from "./WaitersLogin";
import WaitersRegister from "./WaitersRegister";
import AdminDashboard from "./ADminDashboard"; // 👈 FIX NAME (D capital)
import WaiterProfile from "./WaiterProfile";
import WaiterCategory from "./WaiterCategory";
import MenuList from "./MenuList";
import BillPage from "./BillPage";
import AddMenu from "./AddMenu";


ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      {/* Default Page */}
      <Route path="/" element={<Home />} />   {/* 👈 CHANGE DONE */}

      {/* Waiter */}
      <Route path="/waiter-login" element={<WaitersLogin />} />
      <Route path="/waiter-register" element={<WaitersRegister />} />
      <Route path="/categories" element={<WaiterCategory />} />
      <Route path="/menu/:category" element={<MenuList />} />
      <Route path="/bill" element={<BillPage />} />

      {/* Admin */}
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/add-menu" element={<AddMenu />} />
    </Routes>
  </BrowserRouter>
);
