import { useEffect, useState } from "react";
import { getProjects } from "../services/projectService";
import { getTasks } from "../services/taskService";
import { getClients } from "../services/clientService";
import DashboardCards from "../components/DashboardCards";
import DashboardChart from "../components/DashboardChart";
import RecentActivity from "../components/RecentActivity";

function Dashboard() {

    const [clientCount, setClientCount] = useState(0);
    const [projectCount, setProjectCount] = useState(0);
    const [taskCount, setTaskCount] = useState(0);
    const [completedCount, setCompletedCount] = useState(0);

    const [clients, setClients] = useState([]);
    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);

    useEffect(() => {

        fetchClients();
        fetchProjects();
        fetchTasks();

    }, []);

    const fetchClients = async () => {

        try {

            const response = await getClients();

            setClientCount(response.data.data.length);
            setClients(response.data.data);

        } catch (error) {

            console.error(error);

        }

    };

    const fetchProjects = async () => {
    try {
        const response = await getProjects();
        setProjectCount(response.data.data.length);
        setProjects(response.data.data);
    } catch (error) {
        console.error(error);
    }
};

    const fetchTasks = async () => {
    try {
        const response = await getTasks();

        const tasks = response.data.data;

        setTaskCount(tasks.length);
        setTasks(tasks);
        const completed = tasks.filter(
            (task) => task.status === "Completed"
        ).length;

        setCompletedCount(completed);

    } catch (error) {
        console.error(error);
    }
};

    return (
        <div style={{ padding: "30px" }}>
        <h2>Dashboard</h2>

        <p>Welcome to Cloud AI IT Management Platform.</p>

        <DashboardCards
        clientCount={clientCount}
        projectCount={projectCount}
        taskCount={taskCount}
        completedCount={completedCount} 
        />
        <DashboardChart
        clientCount={clientCount}
        projectCount={projectCount}
        taskCount={taskCount}
        completedCount={completedCount}
        />
        <RecentActivity
        clients={clients}
        projects={projects}
        tasks={tasks}
/>
    </div>
);
}

export default Dashboard;

