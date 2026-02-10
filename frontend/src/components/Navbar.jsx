import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  if (!localStorage.getItem("token")) return null;

  return (
    <nav className="navbar">
      <div className="nav-left">
        <h3>CSTech Admin</h3>
      </div>

      <div className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/add-agent">Add Agent</Link>
        <Link to="/upload">Upload CSV</Link>
        <Link to="/tasks">Agent Tasks</Link>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
