import React, { useState } from "react";

function Comp() {
  const [value, setValue] = useState(""); // For input field
  const [tasks, setTasks] = useState([]); // For list of tasks

  
  function addTask() {
    if (value.trim() === "") return; 
    setTasks([...tasks, value]); 
    setValue(""); 
  }


  function deleteTask(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  }

  let flag = false;
  function checkLength() {
    if (tasks.length > 1) {
      flag = true;
    }
  }

  function deleteAll() {
    setTasks([]);
  }

  return (
    <div className="Outer">
      <div className="Container">
        <h1>Todo List</h1>

        
        <div className="search-container">
          <input
            id="inp"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            type="text"
            placeholder="Add new task..."
          />
          <button onClick={addTask}>Add Task</button>
          {tasks.length > 1 ? (
            <button onClick={deleteAll}>Delete All</button>
          ) : null}
        </div>

       
        <ul className="task-container">
          {tasks.map((task, index) => (
            <li
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>{task}</span>
              <button
                onClick={() => deleteTask(index)}
                style={{
                  marginLeft: "10px",
                  backgroundColor: "white",
                  color: "black",
                  border: "1px solid black",
                  padding: "4px 8px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        
        <p style={{ margin: "20px 0px 0px" }}>Total Tasks: {tasks.length}</p>
      </div>
    </div>
  );
}

export default Comp;
