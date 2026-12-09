
import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks";

export const getTasks = async () => {
    const response = await axios.get(API_URL, {
        withCredentials: true
    });

    return response.data;
};

export const addTask = async (task) => {
    const response = await axios.post(API_URL, task, {
        withCredentials: true
    });

    return response.data;
};

export const updateTask = async (id, task) => {
    const response = await axios.put(
        `${API_URL}/${id}`,
        task,
        { withCredentials: true }
    );

    return response.data;
};

export const deleteTask = async (id) => {
    const response = await axios.delete(
        `${API_URL}/${id}`,
        { withCredentials: true }
    );

    return response.data;
};

export const summarizeTask = async (id) => {
    const response = await axios.post(
        `${API_URL}/${id}/summarize`,
        {},
        { withCredentials: true }
    );

    return response.data;
};

export default API_URL;
