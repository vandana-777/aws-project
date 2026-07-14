import axios from "axios";

const API_URL = "http://localhost:5000/clients";

export const getClients = () => {
    return axios.get(API_URL);
};
export const addClient = (clientData) => axios.post(API_URL, clientData);
export const updateClient = (id, clientData) => axios.put(`${API_URL}/${id}`, clientData);
export const deleteClient = (id) => axios.delete(`${API_URL}/${id}`);