import { createBrowserRouter } from "react-router-dom";

import Home from "../pages/Home";
import TodoList from "../pages/ToDoList";
import TodoDetails from "../pages/ToDoDetails";
import AddTodo from "../pages/AddTodo";
import NotFound from "../pages/NotFound";

import Navbar from "../components/Navbar";
import ProtectedRoute from "../components/ProtectedRoute";

export const createAppRouter = (isLoggedIn) => {

    return createBrowserRouter([
        {
            element: <Navbar />,
            children: [

                {
                    path: "/",
                    element: <Home />
                },

                {
                    path: "/todos",
                    element: <TodoList />
                },

                {
                    path: "/todos/add",
                    element: (
                        <ProtectedRoute isLoggedIn={isLoggedIn}>
                            <AddTodo />
                        </ProtectedRoute>
                    )
                },

                {
                    path: "/todos/:id",
                    element: (
                        <ProtectedRoute isLoggedIn={isLoggedIn}>
                            <TodoDetails />
                        </ProtectedRoute>
                    )
                },

                {
                    path: "*",
                    element: <NotFound />
                }

            ]
        }
    ]);
};