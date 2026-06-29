import { useParams } from "react-router-dom";
import todos from "../data/todos";

function TodoDetails() {

    const { id } = useParams();

    const todo = todos.find(t => t.id === Number(id));

    return (
        <>
            <h2>Todo Details</h2>

            <p>{todo.title}</p>
        </>
    );
}

export default TodoDetails;