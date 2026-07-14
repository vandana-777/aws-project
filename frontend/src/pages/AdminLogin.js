import "../styles/login.css";
import { useState } from "react";

function AdminLogin() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {

        alert("Admin Login will be connected to backend.");

    };

    return (

        <div className="login-container">
            <div className="login-card">

            <h2>👨‍💼 Admin Login</h2>

            <input
                type="email"
                placeholder="Enter Admin Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
            />

            <br /><br />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input"  
            />

            <br /><br />

            <button
                className="btn"
                onClick={handleLogin}
            >
                Login
            </button>

        </div>
        </div>

    );

}

export default AdminLogin;