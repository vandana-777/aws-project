import "./../styles/navbar.css";
import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged out successfully");

    navigate("/");

  };

  return (
    <div className="navbar">

      <h2 style={{ margin: 0 }}>
  Cloud-Based AI-Powered IT Project Management Platform
</h2>

      <div className="profile-section">

        <div className="profile">
          👩‍💻 Admin
        </div>

        <button
          onClick={handleLogout}
          style={{
            padding: "8px 16px",
            backgroundColor: "#dc2626",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          🚪 Logout
        </button>

      </div>

    </div>
  );
}

export default Navbar;