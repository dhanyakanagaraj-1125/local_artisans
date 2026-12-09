import axios from "axios";

const API_URL = "http://localhost:5000/api/users";

// REGISTER USER
export const registerUser = async (user) => {
    const response = await axios.post(
        `${API_URL}/register`,
        user,
        { withCredentials: true }
    );
    return response.data;
};

// LOGIN USER
export const loginUser = async (user) => {
    const response = await axios.post(
        `${API_URL}/login`,
        user,
        { withCredentials: true }
    );
    return response.data;
};

// LOGOUT USER
export const logoutUser = async () => {
    const response = await axios.post(
        `${API_URL}/logout`,
        {},
        { withCredentials: true }
    );
    return response.data;
};

// GET USER PROFILE
export const getProfile = async () => {
    const response = await axios.get(
        `${API_URL}/profile`,
        { withCredentials: true }
    );
    return response.data;
};