
import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks";

// GET all tasks
export const getTasks = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// POST - Add task with attachment
export const addTask = async (task) => {
    const response = await axios.post(API_URL, task);
    return response.data;
};

// PUT - Update task with attachment
export const updateTask = async (id, task) => {
    const response = await axios.put(`${API_URL}/${id}`, task);
    return response.data;
};

// DELETE task
export const deleteTask = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};

export default API_URL;
