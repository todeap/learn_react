import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function Layout({ isLoggedIn, logout }) {

    return (
        <>
            <Navbar
                isLoggedIn={isLoggedIn}
                logout={logout}
            />

            <div style={{ padding: "20px" }}>
                <Outlet />
            </div>
        </>
    );
}

export default Layout;