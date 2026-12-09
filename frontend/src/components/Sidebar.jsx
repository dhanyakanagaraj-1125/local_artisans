
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Sidebar() {
    const [role, setRole] = useState(
        localStorage.getItem("userRole") || ""
    );

    useEffect(() => {
        const updateRole = () => {
            setRole(localStorage.getItem("userRole") || "");
        };

        window.addEventListener("userLogin", updateRole);
        window.addEventListener("userLogout", updateRole);

        return () => {
            window.removeEventListener("userLogin", updateRole);
            window.removeEventListener("userLogout", updateRole);
        };
    }, []);

    return (
        <aside className="bg-white p-5 w-full md:w-60 shadow md:min-h-screen shrink-0">
            <h2 className="text-xl font-bold mb-5">
                Menu
            </h2>

            {role && (
                <p className="mb-5 text-sm font-semibold text-blue-600">
                    Role: {role.toUpperCase()}
                </p>
            )}

            <nav className="flex flex-col gap-4">

                <Link to="/">
                    🏠 Dashboard
                </Link>

                <div className="border-t pt-4">
                    <h3 className="font-bold mb-3">
                        Task Management
                    </h3>

                    {role === "admin" && (
                        <>
                            <Link className="block mb-3" to="/tasks/add">
                                ➕ Add Task
                            </Link>

                            <Link className="block mb-3" to="/tasks/update">
                                ✏️ Update Task
                            </Link>

                            <Link className="block mb-3" to="/tasks/delete">
                                🗑️ Delete Task
                            </Link>
                        </>
                    )}

                    {(role === "admin" || role === "customer") && (
                        <>
                            <Link className="block mb-3" to="/tasks/view">
                                📋 View Tasks
                            </Link>

                            <Link className="block mb-3" to="/tasks/ai">
                                🤖 AI Task Summarizer
                            </Link>
                        </>
                    )}
                </div>

                {(role === "admin" || role === "customer") && (
                    <>
                        <Link to="/activity">
                            📊 Activity Feed
                        </Link>

                        <Link to="/chat">
                            💬 Chat
                        </Link>
                    </>
                )}

                {role === "admin" && (
                    <div className="border-t pt-4 flex flex-col gap-4">
                        <h3 className="font-bold">
                            Marketplace
                        </h3>

                        <Link to="/sellers">👨‍🎨 Sellers</Link>
                        <Link to="/products">🛍️ Products</Link>
                        <Link to="/categories">📦 Categories</Link>
                        <Link to="/reviews">⭐ Reviews</Link>
                    </div>
                )}

                {!role && (
                    <>
                        <Link to="/login">🔐 Login</Link>
                        <Link to="/register">📝 Register</Link>
                    </>
                )}
            </nav>
        </aside>
    );
}

export default Sidebar;
