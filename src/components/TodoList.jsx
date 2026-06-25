import { useState } from "react";

function TodoList() {
  const [newTask, setNewTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function handleClick(e) {
    setNewTask(e.target.value);
  }

  function addTask() {
    if (newTask.trim() === "") {
      alert("Write something");
      return;
    }

    setTasks((prevTasks) => [...prevTasks, newTask.trim()]);
    setNewTask("");
  }

  function deleteTask(index) {
    setTasks((prevTasks) => prevTasks.filter((_, i) => i !== index));
  }

  return (
    <div>
      <h1>To-Do List</h1>
      <div className="mainnCountainer">
        <input
          type="text"
          placeholder="Add task over here..."
          value={newTask}
          onChange={handleClick}
        />
        <button onClick={addTask}>➕</button>
      </div>

      <div className="pTag">
        {tasks.length === 0 ? (
          <p>No tasks yet.</p>
        ) : (
          <ul>
            {tasks.map((taskItem, index) => (
              <li key={index}>
                <span>{taskItem}</span>
                <button className="delete-btn" onClick={() => deleteTask(index)} title="Delete task">&times;</button>
              </li>
            ))}
          </ul>
        )}
        {/* <p>{new Date().toLocaleDateString()}</p> */}
      </div>
      <br />
    </div>
  );
}

export default TodoList;
