import React, { useEffect, useState } from "react";
import "./tasks.css";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [deadline, setDeadline] = useState("");

  // 🔹 PRIORITY ORDER FOR SORTING
  const priorityOrder = {
    High: 1,
    Medium: 2,
    Low: 3,
  };

  // 🔹 FETCH TASKS
  const fetchTasks = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/get-tasks");
      const data = await res.json();
      if (data.status === "success") {
        setTasks(data.tasks);
      }
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // 🔹 ADD TASK
  const addTask = async (e) => {
    e.preventDefault();
    if (!taskInput || !deadline) return;

    await fetch("http://127.0.0.1:5000/add-task", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: taskInput,
        priority: priority,
        deadline: deadline, // YYYY-MM-DD stored
      }),
    });

    setTaskInput("");
    setPriority("Medium");
    setDeadline("");
    fetchTasks();
  };

  // 🔹 TOGGLE STATUS
  const toggleComplete = async (task) => {
    const newStatus = task.status === "pending" ? "completed" : "pending";

    await fetch("http://127.0.0.1:5000/update-task", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: task.id,
        status: newStatus,
      }),
    });

    fetchTasks();
  };

  // 🔹 DELETE TASK
  const deleteTask = async (id) => {
    await fetch("http://127.0.0.1:5000/delete-task", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    fetchTasks();
  };

  // 🔹 SORT BY PRIORITY
  const sortedTasks = [...tasks].sort(
    (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
  );

  // 🔹 FORMAT DATE FOR DISPLAY
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // 🔹 CHECK OVERDUE
  const isOverdue = (task) => {
    if (!task.deadline || task.status === "completed") return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const taskDate = new Date(task.deadline);
    taskDate.setHours(0, 0, 0, 0);

    return taskDate < today;
  };

  return (
    <div className="tasks-page">
      <h2>📝 Tasks</h2>

      {/* ADD TASK */}
      <form className="task-form" onSubmit={addTask}>
        <input
          type="text"
          placeholder="Add a new task..."
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
        />

        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />

        <button type="submit">Add Task</button>
      </form>

      {/* TASK LIST */}
      <ul className="task-list">
        {sortedTasks.map((task) => (
          <li
            key={task.id}
            className={`${task.status === "completed" ? "completed" : ""} ${
              isOverdue(task) ? "overdue" : ""
            }`}
          >
            <div className="left">
              <input
                type="checkbox"
                checked={task.status === "completed"}
                onChange={() => toggleComplete(task)}
              />
              <span className="title">{task.title}</span>
            </div>

            <div className="right">
              <span className={`priority ${task.priority.toLowerCase()}`}>
                {task.priority}
              </span>

              <span className="deadline">
                📅 {formatDate(task.deadline)}
              </span>

              <button className="delete" onClick={() => deleteTask(task.id)}>
                ❌
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Tasks;
