import { useState } from "react";
import { USER } from "../auth";
import { useNavigate } from "react-router-dom";

function Login({ login }) {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            username === USER.username &&
            password === USER.password
        ) {
            login();
            navigate("/todos");
        } else {
            setError("Invalid username or password");
        }
    };

    return (
        <div style={{ width: "300px", margin: "100px auto" }}>
            <h2>Login</h2>

            <form onSubmit={handleSubmit}>

                <input
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <br /><br />

                <button type="submit">
                    Login
                </button>

            </form>

            <p style={{ color: "red" }}>
                {error}
            </p>
        </div>
    );
}

export default Login;