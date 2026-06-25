import getToDo from "./services/todo";
import fetchDataByHook from "./hooks/useFetch";

function App() {
  console.log("Calling Hook");
  const {
    data:todo,
    isLoading,
    error
  } = fetchDataByHook(getToDo);

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return (
      <div
        style={{
          background: "red",
          color: "white",
          padding: "10px",
        }}
      >
        {error.message}
      </div>
    );
  }

  return (
    <div>
      <h1>Todo List</h1>

      <ul>
        {todo.map((item) => (
          <li key={item.id}>
            {item.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;