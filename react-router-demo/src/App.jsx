import { useState } from "react";
import { RouterProvider } from "react-router-dom";
import { createAppRouter } from "./router/router";

function App() {

    // Change this to false to test ProtectedRoute
    const [isLoggedIn] = useState(true);

    const router = createAppRouter(isLoggedIn);

    return <RouterProvider router={router} />;
}

export default App;