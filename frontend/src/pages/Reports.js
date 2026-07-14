import { useEffect, useState } from "react";

import { getClients } from "../services/clientService";
import { getProjects } from "../services/projectService";
import { getTasks } from "../services/taskService";

function Reports() {

    const [clients, setClients] = useState(0);
    const [projects, setProjects] = useState(0);
    const [tasks, setTasks] = useState(0);
    const [completed, setCompleted] = useState(0);

    useEffect(() => {

        loadReport();

    }, []);

    const loadReport = async () => {

        try {

            const clientRes = await getClients();
            const projectRes = await getProjects();
            const taskRes = await getTasks();

            setClients(clientRes.data.totalClients);
            setProjects(projectRes.data.data.length);

            const taskList = taskRes.data.data;

            setTasks(taskList.length);

            setCompleted(
                taskList.filter(
                    (task) => task.status === "Completed"
                ).length
            );

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="page">

            <h2>📊 Reports</h2>

            <table>

                <thead>

                    <tr>

                        <th>Category</th>
                        <th>Count</th>

                    </tr>

                </thead>

                <tbody>

                    <tr>

                        <td>Total Clients</td>
                        <td>{clients}</td>

                    </tr>

                    <tr>

                        <td>Total Projects</td>
                        <td>{projects}</td>

                    </tr>

                    <tr>

                        <td>Total Tasks</td>
                        <td>{tasks}</td>

                    </tr>

                    <tr>

                        <td>Completed Tasks</td>
                        <td>{completed}</td>

                    </tr>

                </tbody>

            </table>

        </div>

    );

}

export default Reports;