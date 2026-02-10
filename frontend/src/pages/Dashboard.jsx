import React from "react";
function Dashboard() {
  return (
    <div className="container">
      <h2>Admin Dashboard</h2>

      <p>
        From here you can manage agents, upload CSV files and view distributed
        tasks.
      </p>

      <ul>
        <li>Add and manage agents</li>
        <li>Upload CSV / Excel files</li>
        <li>Automatically distribute data among agents</li>
      </ul>
    </div>
  );
}

export default Dashboard;
