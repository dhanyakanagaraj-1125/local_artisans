
import React from "react";
import Register from './pages/Register'
import Login from './pages/Login'
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import DashBoard from "./pages/DashBoard";
import Task from './pages/Task'
import ErrorBoundary from "./components/ErrorBoundary";

import { Routes, Route } from "react-router-dom";

const App = () => {
    return (
        <>
            <Navbar />

            <div className="flex">
                <Sidebar />

                <ErrorBoundary>
                    <Routes>
                        <Route path="/" element={<DashBoard />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />

                        {/* Task Attachment Upload */}
                        <Route path="/tasks" element={<Task />} />

                    </Routes>
                </ErrorBoundary>
            </div>
        </>
    );
};

export default App;
