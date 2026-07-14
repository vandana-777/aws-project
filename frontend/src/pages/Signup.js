import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {

    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const navigate = useNavigate();

    const handleSignup = async () => {

    try {

        const response = await axios.post(
            "http://localhost:5000/auth/signup",
            {
                name,
                email,
                password
            }
        );

        alert(response.data.message);

        if (response.data.success) {

            navigate("/employee-login");

        }

    } catch (error) {

        alert(
            error.response?.data?.message || "Signup Failed"
        );

    }

};

    return(

        <div className="login-container">
            <div className="login-card">

            <h2>📝 Employee Sign Up</h2>

            <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e)=>setName(e.target.value)}
                className="input"
            />

            <br /><br />

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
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
                onClick={handleSignup}
            >
                Create Account
            </button>

        </div>
        </div>

    );

}

export default Signup;