import { useState } from "react";

function AIAssistant() {
    const [question, setQuestion] = useState("");
    const [response, setResponse] = useState("");

    const askAI = () => {

        if (question.trim() === "") {
            setResponse("Please enter a question.");
            return;
        }

        // Temporary AI response
        setResponse(
            "🤖 AI Assistant: This feature is ready. We can integrate Azure OpenAI or ChatGPT API later."
        );
    };

    return (
        <div style={{ padding: "30px" }}>
            <h2>🤖 AI Assistant</h2>

            <p>
                Ask questions about your projects, clients, or tasks.
            </p>

            <textarea
                rows="5"
                style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "8px"
                }}
                placeholder="Example: Show all pending projects..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
            />

            <br /><br />

            <button
                onClick={askAI}
                style={{
                    padding: "10px 20px",
                    background: "#4f46e5",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer"
                }}
            >
                Ask AI
            </button>

            <div
                style={{
                    marginTop: "25px",
                    background: "#ffffff",
                    padding: "20px",
                    borderRadius: "10px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
                }}
            >
                <h3>AI Response</h3>
                <p>{response}</p>
            </div>
        </div>
    );
}

export default AIAssistant;