
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Reviews from "./pages/Reviews";
import Categories from "./pages/Categories";
import Products from "./pages/Products";
import Sellers from "./pages/Sellers";
import ActivityFeed from "./pages/ActivityFeed";
import Chat from "./pages/Chat";
import DashBoard from "./pages/DashBoard";
import Task from "./pages/Task";
import ErrorBoundary from "./components/ErrorBoundary";

const App = () => {
    return (
        <>
            <Navbar />

            <div className="flex flex-col md:flex-row">
                <Sidebar />

                <main className="flex-1 min-w-0">
                    <ErrorBoundary>
                        <Routes>
                            <Route path="/" element={<DashBoard />} />

                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />

                            <Route path="/reviews" element={<Reviews />} />
                            <Route path="/categories" element={<Categories />} />
                            <Route path="/products" element={<Products />} />
                            <Route path="/sellers" element={<Sellers />} />

                            <Route path="/activity" element={<ActivityFeed />} />
                            <Route path="/chat" element={<Chat />} />

                            {/* Existing Task.jsx - Separate routes */}
                            <Route path="/tasks" element={<Navigate to="/tasks/view" replace />} />
                            <Route path="/tasks/add" element={<Task />} />
                            <Route path="/tasks/view" element={<Task />} />
                            <Route path="/tasks/update" element={<Task />} />
                            <Route path="/tasks/delete" element={<Task />} />
                            <Route path="/tasks/ai" element={<Task />} />

                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </ErrorBoundary>
                </main>
            </div>
        </>
    );
};

export default App;
