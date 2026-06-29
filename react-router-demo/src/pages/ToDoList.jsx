import { Link } from "react-router-dom";
import todos from "../data/todos";

function TodoList() {

    return (
        <>
            <h2>Todo List</h2>

            {todos.map(todo => (

                <div key={todo.id}>

                    <Link to={`/todos/${todo.id}`}>
                        {todo.title}
                    </Link>

                </div>

            ))}
        </>
    );
}

export default TodoList;