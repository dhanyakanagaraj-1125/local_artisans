
import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
    try {
        // Get cookie from Socket.IO handshake
        const cookieHeader = socket.handshake.headers.cookie;

        // User is not logged in
        if (!cookieHeader) {
            return next(new Error("Authentication required"));
        }

        // Find token cookie
        const tokenCookie = cookieHeader
            .split(";")
            .find((cookie) =>
                cookie.trim().startsWith("token=")
            );

        // Token does not exist
        if (!tokenCookie) {
            return next(new Error("Authentication required"));
        }

        const token = decodeURIComponent(
            tokenCookie.trim().substring("token=".length)
        );

        // Verify JWT
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Store authenticated user
        socket.user = {
            id: decoded.id,
            name: decoded.name,
            role: decoded.role
        };

        // Allow connection
        next();

    } catch (error) {
        console.error(
            "Socket authentication error:",
            error.message
        );

        next(new Error("Invalid authentication token"));
    }
};

export default socketAuth;
