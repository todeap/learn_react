import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, name: "Learn HTML", checked: false },
    { id: 2, name: "Learn CSS", checked: false },
    { id: 3, name: "Learn React", checked: false }
  ]);

  const handleCheck = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? { ...task, checked: !task.checked }
        : task
    );

    setTasks(updatedTasks);
  };

  const deleteSelected = () => {
    const remainingTasks = tasks.filter(
      (task) => !task.checked
    );

    setTasks(remainingTasks);
  };

  return (
    <div>
      <h2>Checklist</h2>

      {tasks.map((task) => (
        <div key={task.id}>
          <input
            type="checkbox"
            checked={task.checked}
            onChange={() => handleCheck(task.id)}
          />

          <label>{task.name}</label>
        </div>
      ))}

      <br />

      <button onClick={deleteSelected}>
        Delete Completed
      </button>
    </div>
  );
}

export default App;