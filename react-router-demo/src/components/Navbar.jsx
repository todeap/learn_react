import { Link, Outlet } from "react-router-dom";

function Navbar() {

    return (
        <>
            <nav>

                <Link to="/">Home</Link>

                {" | "}

                <Link to="/todos">Todos</Link>

                {" | "}

                <Link to="/todos/add">
                    Add Todo
                </Link>

            </nav>

            <hr />

            <Outlet />
        </>
    );
}

export default Navbar;