import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import NotificationBell from "./NotificationBell";
import { logoutUser } from "../services/userApi";
import { disconnectSocket } from "../services/socket";

function Navbar() {
    const navigate = useNavigate();

    const [isLoggedIn, setIsLoggedIn] = useState(
        Boolean(localStorage.getItem("userRole"))
    );

    useEffect(() => {
        const handleLogin = () => {
            setIsLoggedIn(true);
        };

        const handleLogout = () => {
            setIsLoggedIn(false);
        };

        window.addEventListener("userLogin", handleLogin);
        window.addEventListener("userLogout", handleLogout);

        return () => {
            window.removeEventListener("userLogin", handleLogin);
            window.removeEventListener("userLogout", handleLogout);
        };
    }, []);

    const handleLogout = async () => {
        try {
            await logoutUser();

            alert("Logout successful!");

        } catch (error) {
            console.error("Logout error:", error);

            alert(
                error.response?.data?.message ||
                "Logout request failed. Please check your connection."
            );

        } finally {
            // Disconnect Socket.IO
            disconnectSocket();

            // Clear frontend user data
            localStorage.removeItem("userRole");
            localStorage.removeItem("user");

            // Update Navbar and Sidebar
            window.dispatchEvent(new Event("userLogout"));

            // Redirect to Login
            navigate("/login");
        }
    };

    return (
        <div className="flex items-center flex-wrap gap-4 p-3 bg-white shadow">

            <Link to="/" className="hover:underline">
                Dashboard
            </Link>

            <Link to="/tasks" className="hover:underline">
                Tasks
            </Link>

            <Link to="/activity" className="hover:underline">
                Activity
            </Link>

            <Link to="/chat" className="hover:underline">
                Chat
            </Link>

            <Link to="/products" className="hover:underline">
                Products
            </Link>

            {!isLoggedIn && (
                <>
                    <Link to="/register" className="hover:underline">
                        Register
                    </Link>

                    <Link to="/login" className="hover:underline">
                        Login
                    </Link>
                </>
            )}

            {isLoggedIn && (
                <>
                    <NotificationBell />

                    <button
                        onClick={handleLogout}
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                    >
                        Logout
                    </button>
                </>
            )}

        </div>
    );
}

export default Navbar;