import "./../styles/sidebar.css";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
  className="sidebar"
>
      <h2 className="logo">☁️ Cloud AI</h2>

      <ul>
        <li>
          <Link to="/dashboard">🏠 Dashboard</Link>
        </li>

        <li>
          <Link to="/clients">👥 Clients</Link>
        </li>

        <li>
          <Link to="/projects">📁 Projects</Link>
        </li>

        <li>
          <Link to="/tasks">📋 Tasks</Link>
        </li>

        <li>
          <Link to="/ai">🤖 AI Assistant</Link>
        </li>

        <li>
          <Link to="/reports">📊 Reports</Link>
        </li>
       
      </ul>
    </div>
  );
}


export default Sidebar;