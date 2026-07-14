import axios from "axios";

const API_URL = "http://localhost:5000/projects";

export const getProjects = () => {
  return axios.get(API_URL);
};

export const addProject = (projectData) => {
  return axios.post(API_URL, projectData);
};

export const updateProject = (id, projectData) => {
  return axios.put(`${API_URL}/${id}`, projectData);
};

export const deleteProject = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};