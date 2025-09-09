import React, { useState } from "react";

function Comp() {
  const [value, setValue] = useState("");      // For input field
  const [tasks, setTasks] = useState([]);      // For list of tasks

  // Add a new task
  function addTask() {
    if (value.trim() === "") return; // Stop empty tasks
    setTasks([...tasks, value]);     // Add new task to array
    setValue("");                    // Clear input
  }

  // Delete a task
  function deleteTask(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  }

  return (
    <div className="Outer">
      <div className="Container">
        <h1>Todo List</h1>

        {/* Input and Button */}
        <div className="search-container">
          <input
            id="inp"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            type="text"
            placeholder="Add new task..."
          />
          <button onClick={addTask}>Add Task</button>
        </div>

        {/* Task List */}
        <ul className="task-container">
          {tasks.map((task, index) => (
            <li key={index} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>{task}</span>
              <button 
                onClick={() => deleteTask(index)} 
                style={{ marginLeft: "10px", backgroundColor: "white", color: "black", border: "1px solid black", padding: "4px 8px", cursor: "pointer" }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {/* Task Counter */}
        <p style={{ margin: "20px 0px 0px" }}>Total Tasks: {tasks.length}</p>
      </div>
    </div>
  );
}

export default Comp;
