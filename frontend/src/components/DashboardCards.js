function DashboardCards({
    clientCount,
    projectCount,
    taskCount,
    completedCount
}) {
    return (
        <div
            style={{
                display: "flex",
                gap: "20px",
                flexWrap: "wrap",
                marginTop: "30px"
            }}
        >
            <div style={cardStyle}>
                <h3>👥 Clients</h3>
                <h1>{clientCount}</h1>
            </div>

            <div style={cardStyle}>
                <h3>📁 Projects</h3>
                <h1>{projectCount}</h1>
            </div>

            <div style={cardStyle}>
                <h3>📋 Tasks</h3>
                <h1>{taskCount}</h1>
            </div>

            <div style={cardStyle}>
                <h3>✅ Completed Tasks</h3>
                <h1>{completedCount}</h1>
            </div>
        </div>
    );
}

const cardStyle = {
    width: "220px",
    background: "#ffffff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
    textAlign: "center"
};

export default DashboardCards;