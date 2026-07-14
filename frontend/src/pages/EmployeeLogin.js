import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function EmployeeLogin() {

    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const navigate = useNavigate();

    const handleLogin = async () => {

    try {

        const response = await axios.post(
            "http://localhost:5000/auth/login",
            {
                email,
                password,
                role: "employee"
            }
        );

        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));

        alert(response.data.message);

        navigate("/dashboard");

    } catch (error) {

        alert(
            error.response?.data?.message || "Login Failed"
        );

    }

};

    return(

        <div className="login-container">
            <div className="login-card">

            <h2>👨‍💻 Employee Login</h2>

            <input
                type="email"
                placeholder="Enter Employee Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
            />

            <br /><br />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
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

export default EmployeeLogin;