import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddAgent from "./pages/AddAgent";
import UploadCSV from "./pages/UploadCSV";
import AgentTasks from "./pages/AgentTasks";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-agent" element={<AddAgent />} />
        <Route path="/upload" element={<UploadCSV />} />
        <Route path="/tasks" element={<AgentTasks />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
