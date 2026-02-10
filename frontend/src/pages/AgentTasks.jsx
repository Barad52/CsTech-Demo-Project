import React from "react";
import axios from "axios";
import { useEffect, useState } from "react";

function AgentTasks() {
  const [groupedTasks, setGroupedTasks] = useState({});

  useEffect(() => {
    axios
      .get("http://localhost:9587/api/tasks", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        const tasks = res.data;

        // Group tasks by agent name
        const grouped = {};
        tasks.forEach((task) => {
          const agentName = task.agent?.name || "Unassigned";

          if (!grouped[agentName]) {
            grouped[agentName] = [];
          }

          grouped[agentName].push(task);
        });

        setGroupedTasks(grouped);
      });
  }, []);

  return (
    <div className="container">
      <h2>Distributed Tasks</h2>

      {Object.keys(groupedTasks).map((agentName, index) => (
        <div key={index} style={{ marginBottom: "25px" }}>
          <h3 style={{ borderBottom: "1px solid #ccc" }}>
            Agent: {agentName}
          </h3>

          {groupedTasks[agentName].map((task, i) => (
            <div
              key={i}
              style={{
                background: "#f9f9f9",
                padding: "10px",
                margin: "10px 0",
                borderRadius: "4px",
              }}
            >
              <p><strong>Name:</strong> {task.firstName}</p>
              <p><strong>Phone:</strong> {task.phone}</p>
              <p><strong>Notes:</strong> {task.notes}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default AgentTasks;
