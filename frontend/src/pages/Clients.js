import "../styles/common.css";
import { useEffect, useState } from "react";
import { getClients, addClient, updateClient, deleteClient } from "../services/clientService";
function Clients() {
    const [clients, setClients] = useState([]);

    const [companyName, setCompanyName] = useState("");
    const [contactPerson, setContactPerson] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [showForm, setShowForm] = useState(false);

    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchClients();
    },[]);
    
    const fetchClients = async () => {
        try {
            const response = await getClients();
            setClients(response.data.data);
        } catch (error) {
            console.error(error);
        }
    };
    
    const handleEdit = (client) => {
        setEditingId(client.id);
        setCompanyName(client.company_name);
        setContactPerson(client.contact_person);
        setEmail(client.email);
        setPhone(client.phone);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this client?");
        if (!confirmDelete) return;

        try {
            await deleteClient(id);
            alert("Client deleted successfully!");
            fetchClients(); // Refresh the table
        } catch (error) {
            console.error(error);
            alert("Failed to delete client");
        }
    };

    const handleSaveClient = async () => {
        try {
            const clientData = {
                company_name: companyName,
                contact_person: contactPerson,
                email: email,
                phone: phone
            };

            if(editingId) {
                await updateClient(editingId, clientData);
                alert("Client Updated Successfully!");
                setEditingId(null);
            } else {
                await addClient(clientData);
                alert("Client Added Successfully!");
            }

            
            setCompanyName("");
            setContactPerson("");
            setEmail("");
            setPhone("");
            setShowForm(false);
            
            fetchClients(); // Refresh the table
            } catch (error) {
                console.error(error);
                alert("Failed to add client");
            }
        };
    return (
         <div className="page">
            <h2>Clients Management</h2>

            <button
             className="btn"
            onClick={() => setShowForm(!showForm)}

                >
                    + Add Client  
            </button>

            {showForm && (
                <div style={{
                    marginBottom: "20px",
                    border: "1px solid #ddd",
                    padding: "20px",
                    borderRadius: "8px",
                    background: "#f9f9f9"
                }}>
                    <input
                        type="text"
                        placeholder="Company Name"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        style={{margin:"5px",padding:"8px"}}
                    />
                    <input
                        type="text"
                        placeholder="Contact Person"
                        value={contactPerson}
                        onChange={(e) => setContactPerson(e.target.value)}
                        style={{margin:"5px",padding:"8px"}}
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                        style={{margin:"5px",padding:"8px"}}
                    />
                    <input
                        type="text"
                        placeholder="Phone"
                        value={phone}
                        onChange={(e)=>setPhone(e.target.value)}
                        style={{margin:"5px",padding:"8px"}}
                    />
                    <br/><br/>
                    <button
                    onClick={handleSaveClient}
                    style={{
                        padding:"8px 15px",
                        background:"green",
                        color:"white",
                        border:"none"
                    }}
                    >
                        Save Client
                    </button>

        </div>
  )}

            <table
                border="1"
                cellPadding="10"
                style={{
                    width: "100%",
                    borderCollapse: "collapse"
                }}
            >
                <thead>
                    <tr>
                        <th>Company</th>
                        <th>Contact Person</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {clients.map((client) => (
                        <tr key={client.id}>
                            <td>{client.company_name}</td>
                            <td>{client.contact_person}</td>
                            <td>{client.email}</td>
                            <td>{client.phone}</td>
                            <td>
                                <button
                                className="action-btn edit"
                                onClick={() => handleEdit(client)}
                                >
                                    Edit
                                </button>
                                
                                <button
                                className="action-btn delete"
                                onClick={() => handleDelete(client.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Clients;