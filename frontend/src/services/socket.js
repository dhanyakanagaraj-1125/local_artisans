
import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:5000";

const socket = io(SOCKET_URL, {
    withCredentials: true,
    autoConnect: false,
    transports: ["websocket", "polling"]
});

// Connect only after login
export const connectSocket = () => {
    const role = localStorage.getItem("userRole");

    // Do not connect if user is not logged in
    if (!role) {
        console.log("Authentication required. Socket connection denied.");
        return false;
    }

    if (!socket.connected) {
        socket.connect();
    }

    return socket;
};

// Disconnect during logout
export const disconnectSocket = () => {
    if (socket.connected) {
        socket.disconnect();
        console.log("Socket disconnected");
    }
};

// Socket connection events
socket.on("connect", () => {
    console.log("Socket connected successfully");
    console.log("Socket ID:", socket.id);
});

socket.on("connect_error", (error) => {
    console.error("Socket authentication error:", error.message);
});

socket.on("disconnect", (reason) => {
    console.log("Socket disconnected:", reason);
});

export default socket;
