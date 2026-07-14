import "./App.css";
import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import Clients from "./pages/Clients";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import AIAssistant from "./pages/AIAssistant";
import Reports from "./pages/Reports";

import Welcome from "./pages/Welcome";
import AdminLogin from "./pages/AdminLogin";
import EmployeeLogin from "./pages/EmployeeLogin";
import Signup from "./pages/Signup";

function App() {
  return (
    <Routes>

      {/* Authentication Pages */}
      <Route path="/" element={<Welcome />} />
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route path="/employee-login" element={<EmployeeLogin />} />
      <Route path="/signup" element={<Signup />} />

      {/* Dashboard Pages */}
      <Route
        path="/dashboard"
        element={
          <Layout>
            <Dashboard />
          </Layout>
        }
      />

      <Route
        path="/clients"
        element={
          <Layout>
            <Clients />
          </Layout>
        }
      />

      <Route
        path="/projects"
        element={
          <Layout>
            <Projects />
          </Layout>
        }
      />

      <Route
        path="/tasks"
        element={
          <Layout>
            <Tasks />
          </Layout>
        }
      />

      <Route
        path="/ai"
        element={
          <Layout>
            <AIAssistant />
          </Layout>
        }
      />

      <Route
        path="/reports"
        element={
          <Layout>
            <Reports />
          </Layout>
        }
      />

    </Routes>
  );
}

export default App;