import { useState } from "react";

export const AddTask = () => {
  const [taskName, setTaskName] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Low");
  const [tasks, setTasks] = useState([]);

  const handleAddTask = () => {
    if (!taskName.trim()) {
      alert("Enter a task");
      return;
    }

    const newTask = {
      id: Date.now(),
      name: taskName,
      dueDate,
      priority,
      status: "Pending",
    };

    setTasks([...tasks, newTask]);

    setTaskName("");
    setDueDate("");
    setPriority("Low");
  };

  const handleToggle = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? {
            ...task,
            status:
              task.status === "Pending" ? "Completed" : "Pending",
          }
        : task
    );

    setTasks(updatedTasks);
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <>
      <h1 style={{ textAlign: "center" }}>Todo List</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          marginBottom: "30px",
        }}
      >
        <input
          type="text"
          placeholder="Enter task"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <button onClick={handleAddTask}>Add Task</button>
      </div>

      <table
        border="1"
        width="100%"
        cellPadding="15"
        style={{ borderCollapse: "collapse", textAlign: "center" }}
      >
        <thead style={{ backgroundColor: "#333", color: "white" }}>
          <tr>
            <th>Task</th>
            <th>Due Date</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.name}</td>
              <td>{task.dueDate}</td>
              <td>{task.priority}</td>
              <td>{task.status}</td>
              <td>
                <button
                  style={{
                    backgroundColor: "green",
                    color: "white",
                    marginRight: "10px",
                    textDecoration:"line-through"
                                  }}
                  onClick={() => handleToggle(task.id)}
                >
                  Toggle
                </button>

                <button
                  style={{
                    backgroundColor: "red",
                    color: "white",
                  }}
                  onClick={() => handleDelete(task.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};