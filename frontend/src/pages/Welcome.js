import { Link } from "react-router-dom";
import "../styles/welcome.css";
import officeImage from "../assets/office.jpeg";

function Welcome() {
  return (
    <div className="welcome-container">

      <div className="left-panel">
        <img
        src={officeImage}
        alt="Office"
        style={{
        width: "100%",
        height: "100%",
        objectFit: "cover"
    }}
  />
</div>

      <div className="right-panel">

        <div className="login-card">

          <h2>Welcome Back</h2>

          <p>Select how you want to continue</p>

          <Link to="/admin-login">
            <button className="login-btn">
              👨‍💼 Admin Login
            </button>
          </Link>

          <Link to="/employee-login">
            <button className="login-btn">
              👨‍💻 Employee Login
            </button>
          </Link>

          <Link to="/signup">
            <button className="signup-btn">
              📝 Employee Sign Up
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Welcome;