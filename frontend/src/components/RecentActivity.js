function RecentActivity({ clients, projects, tasks }) {

    return (

        <div
            style={{
                marginTop: "35px",
                background: "#fff",
                padding: "20px",
                borderRadius: "10px",
                boxShadow: "0 2px 8px rgba(0,0,0,.1)"
            }}
        >

            <h3>🕒 Recent Activity</h3>

            <ul style={{ lineHeight: "2" }}>

                {clients.slice(0,2).map(client=>(
                    <li key={client.id}>
                        👥 Client <b>{client.company_name}</b> added.
                    </li>
                ))}

                {projects.slice(0,2).map(project=>(
                    <li key={project.id}>
                        📁 Project <b>{project.project_name}</b> created.
                    </li>
                ))}

                {tasks.slice(0,2).map(task=>(
                    <li key={task.id}>
                        📋 Task <b>{task.task_name}</b> assigned to {task.assigned_to}.
                    </li>
                ))}

            </ul>

        </div>

    );

}

export default RecentActivity;