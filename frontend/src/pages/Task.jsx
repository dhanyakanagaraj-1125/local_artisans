
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { summarizeTask } from "../services/taskApi";

const API_URL = "http://localhost:5000/api/tasks";
const PROFILE_URL = "http://localhost:5000/api/users/profile";

function Task() {
    const location = useLocation();
    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);
    const [userRole, setUserRole] = useState("");
    const [profileLoading, setProfileLoading] = useState(true);
    const [loading, setLoading] = useState(false);
    const [summarizingId, setSummarizingId] = useState(null);
    const [summary, setSummary] = useState({});
    const [editingTask, setEditingTask] = useState(null);
    const [file, setFile] = useState(null);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        status: "pending",
        dueDate: ""
    });

    const currentPage = location.pathname;

    const isAdmin = userRole === "admin";
    const isAddPage = currentPage === "/tasks/add";
    const isViewPage = currentPage === "/tasks/view";
    const isUpdatePage = currentPage === "/tasks/update";
    const isDeletePage = currentPage === "/tasks/delete";
    const isAIPage = currentPage === "/tasks/ai";

    // Get logged-in user's profile and role
    const fetchProfile = async () => {
        try {
            const response = await axios.get(PROFILE_URL, {
                withCredentials: true
            });

            const user = response.data.user;
            const role = user?.role || "";

            setUserRole(role);

            if (role) {
                localStorage.setItem("userRole", role);
                localStorage.setItem("user", JSON.stringify(user));
            }
        } catch (error) {
            console.error("Profile error:", error);
            setUserRole("");
        } finally {
            setProfileLoading(false);
        }
    };

    // Get all tasks
    const fetchTasks = async () => {
        try {
            const response = await axios.get(API_URL, {
                withCredentials: true
            });

            const data = response.data;

            setTasks(
                Array.isArray(data)
                    ? data
                    : Array.isArray(data.tasks)
                        ? data.tasks
                        : []
            );
        } catch (error) {
            console.error("Fetch tasks error:", error);
            alert(
                error.response?.data?.message ||
                "Unable to fetch tasks"
            );
        }
    };

    useEffect(() => {
        fetchProfile();
        fetchTasks();
    }, []);

    // Protect admin-only pages
    useEffect(() => {
        if (!profileLoading && userRole && !isAdmin) {
            if (isAddPage || isUpdatePage || isDeletePage) {
                alert("Only Admin can access this page");
                navigate("/tasks/view", { replace: true });
            }
        }
    }, [
        profileLoading,
        userRole,
        isAdmin,
        isAddPage,
        isUpdatePage,
        isDeletePage,
        navigate
    ]);

    const resetForm = () => {
        setFormData({
            title: "",
            description: "",
            status: "pending",
            dueDate: ""
        });
        setFile(null);
        setEditingTask(null);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Validate task image
    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];

        if (!selectedFile) {
            setFile(null);
            return;
        }

        if (!selectedFile.type.startsWith("image/")) {
            alert("Only image files are allowed");
            e.target.value = "";
            setFile(null);
            return;
        }

        if (selectedFile.size > 5 * 1024 * 1024) {
            alert("Image size must be less than 5 MB");
            e.target.value = "";
            setFile(null);
            return;
        }

        setFile(selectedFile);
    };

    // Add or update task
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isAdmin) {
            alert("Only Admin can add or update tasks");
            return;
        }

        try {
            setLoading(true);

            const data = new FormData();
            data.append("title", formData.title.trim());
            data.append("description", formData.description.trim());
            data.append("status", formData.status);
            data.append("dueDate", formData.dueDate);

            if (file) {
                data.append("file", file);
            }

            if (isUpdatePage && editingTask) {
                await axios.put(
                    `${API_URL}/${editingTask._id}`,
                    data,
                    { withCredentials: true }
                );

                alert("Task updated successfully");
            } else {
                await axios.post(
                    API_URL,
                    data,
                    { withCredentials: true }
                );

                alert("Task added successfully");
            }

            resetForm();
            await fetchTasks();

            if (isAddPage) {
                navigate("/tasks/view");
            }
        } catch (error) {
            console.error("Save task error:", error);
            alert(
                error.response?.data?.message ||
                "Unable to save task"
            );
        } finally {
            setLoading(false);
        }
    };

    // Select a task to update
    const handleEdit = (task) => {
        if (!isAdmin) {
            alert("Only Admin can update tasks");
            return;
        }

        setEditingTask(task);

        setFormData({
            title: task.title || "",
            description: task.description || "",
            status: task.status || "pending",
            dueDate: task.dueDate
                ? new Date(task.dueDate).toISOString().substring(0, 10)
                : ""
        });

        setFile(null);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Delete task
    const handleDelete = async (id) => {
        if (!isAdmin) {
            alert("Only Admin can delete tasks");
            return;
        }

        const confirmed = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmed) return;

        try {
            await axios.delete(`${API_URL}/${id}`, {
                withCredentials: true
            });

            setTasks((previousTasks) =>
                previousTasks.filter((task) => task._id !== id)
            );

            setSummary((previousSummary) => {
                const updatedSummary = { ...previousSummary };
                delete updatedSummary[id];
                return updatedSummary;
            });

            alert("Task deleted successfully");
        } catch (error) {
            console.error("Delete task error:", error);
            alert(
                error.response?.data?.message ||
                "Unable to delete task"
            );
        }
    };

    // AI Task Summarizer - Admin and Customer
    const handleSummarize = async (id) => {
        try {
            setSummarizingId(id);

            const response = await summarizeTask(id);

            if (!response.success) {
                throw new Error(
                    response.message || "Unable to generate summary"
                );
            }

            setSummary((previousSummary) => ({
                ...previousSummary,
                [id]: response.summary
            }));
        } catch (error) {
            console.error("AI Summary error:", error);
            alert(
                error.response?.data?.message ||
                error.message ||
                "Unable to generate task summary"
            );
        } finally {
            setSummarizingId(null);
        }
    };

    if (profileLoading) {
        return (
            <div className="w-full p-8 text-center">
                Checking user permissions...
            </div>
        );
    }

    if (!userRole) {
        return (
            <div className="w-full p-8 text-center">
                <h2 className="text-xl font-bold text-red-600">
                    Please login first
                </h2>
                <button
                    onClick={() => navigate("/login")}
                    className="mt-4 bg-blue-600 text-white px-5 py-2 rounded"
                >
                    Go to Login
                </button>
            </div>
        );
    }

    if (
        !isAddPage &&
        !isViewPage &&
        !isUpdatePage &&
        !isDeletePage &&
        !isAIPage
    ) {
        return (
            <div className="w-full p-8">
                <h2 className="text-xl font-bold">Invalid Task Page</h2>
                <button
                    onClick={() => navigate("/tasks/view")}
                    className="mt-4 bg-blue-600 text-white px-5 py-2 rounded"
                >
                    View Tasks
                </button>
            </div>
        );
    }

    if (!isAdmin && (isAddPage || isUpdatePage || isDeletePage)) {
        return (
            <div className="w-full p-8 text-center">
                Redirecting...
            </div>
        );
    }

    const pageTitle = isAddPage
        ? "Add New Task"
        : isViewPage
            ? "Available Tasks"
            : isUpdatePage
                ? "Update Task"
                : isDeletePage
                    ? "Delete Tasks"
                    : "AI Task Summarizer";

    return (
        <div className="w-full p-6 md:p-8">

            <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
                <div>
                    <h1 className="text-3xl font-bold">
                        {pageTitle}
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Task Management
                    </p>
                </div>

                <span className={`px-4 py-2 rounded font-semibold ${
                    isAdmin
                        ? "bg-green-100 text-green-700"
                        : "bg-blue-100 text-blue-700"
                }`}>
                    {userRole.toUpperCase()}
                </span>
            </div>

            {/* ADD TASK PAGE */}
            {isAddPage && isAdmin && (
                <div className="bg-white shadow-md rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-5">
                        Create New Task
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="text"
                            name="title"
                            placeholder="Enter Task Title"
                            value={formData.title}
                            onChange={handleChange}
                            className="border p-3 rounded w-full"
                            required
                        />

                        <textarea
                            name="description"
                            placeholder="Enter Task Description"
                            value={formData.description}
                            onChange={handleChange}
                            className="border p-3 rounded w-full"
                            rows="4"
                            required
                        />

                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="border p-3 rounded w-full"
                        >
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                        </select>

                        <input
                            type="date"
                            name="dueDate"
                            value={formData.dueDate}
                            onChange={handleChange}
                            className="border p-3 rounded w-full"
                        />

                        <div>
                            <label className="block font-medium mb-2">
                                Task Attachment (Image - Maximum 5 MB)
                            </label>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="border p-3 rounded w-full"
                            />

                            {file && (
                                <p className="text-sm text-green-600 mt-2">
                                    Selected: {file.name}
                                </p>
                            )}
                        </div>

                        <div className="flex gap-3">
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-blue-600 text-white px-6 py-3 rounded disabled:opacity-50"
                            >
                                {loading ? "Adding..." : "Add Task"}
                            </button>

                            <button
                                type="button"
                                onClick={() => navigate("/tasks/view")}
                                className="bg-gray-500 text-white px-6 py-3 rounded"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* UPDATE TASK PAGE */}
            {isUpdatePage && isAdmin && (
                <div className="space-y-6">
                    {editingTask && (
                        <div className="bg-white shadow-md rounded-lg p-6">
                            <h2 className="text-xl font-semibold mb-5">
                                Edit: {editingTask.title}
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <input
                                    type="text"
                                    name="title"
                                    placeholder="Task Title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    className="border p-3 rounded w-full"
                                    required
                                />

                                <textarea
                                    name="description"
                                    placeholder="Task Description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    className="border p-3 rounded w-full"
                                    rows="4"
                                    required
                                />

                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    className="border p-3 rounded w-full"
                                >
                                    <option value="pending">Pending</option>
                                    <option value="in-progress">In Progress</option>
                                    <option value="completed">Completed</option>
                                </select>

                                <input
                                    type="date"
                                    name="dueDate"
                                    value={formData.dueDate}
                                    onChange={handleChange}
                                    className="border p-3 rounded w-full"
                                />

                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="border p-3 rounded w-full"
                                />

                                {file && (
                                    <p className="text-sm text-green-600">
                                        Selected: {file.name}
                                    </p>
                                )}

                                <div className="flex gap-3">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="bg-blue-600 text-white px-6 py-3 rounded disabled:opacity-50"
                                    >
                                        {loading ? "Updating..." : "Update Task"}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={resetForm}
                                        className="bg-gray-500 text-white px-6 py-3 rounded"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    <h2 className="text-xl font-semibold">
                        Select a task to update
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {tasks.map((task) => (
                            <div key={task._id} className="bg-white shadow rounded-lg p-5">
                                <h3 className="font-bold text-lg">
                                    {task.title}
                                </h3>
                                <p className="text-gray-600 mt-2">
                                    {task.description}
                                </p>
                                <button
                                    onClick={() => handleEdit(task)}
                                    className="mt-4 bg-yellow-500 text-white px-4 py-2 rounded"
                                >
                                    Select to Update
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* DELETE TASK PAGE */}
            {isDeletePage && isAdmin && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tasks.map((task) => (
                        <div key={task._id} className="bg-white shadow rounded-lg p-5">
                            <h3 className="font-bold text-lg">
                                {task.title}
                            </h3>
                            <p className="text-gray-600 mt-2">
                                {task.description}
                            </p>
                            <button
                                onClick={() => handleDelete(task._id)}
                                className="mt-4 bg-red-600 text-white px-4 py-2 rounded"
                            >
                                Delete Task
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* VIEW TASK PAGE */}
            {isViewPage && (
                <div className="overflow-x-auto bg-white rounded-lg shadow">
                    <table className="w-full border-collapse">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 border">Title</th>
                                <th className="p-3 border">Description</th>
                                <th className="p-3 border">Status</th>
                                <th className="p-3 border">Due Date</th>
                                <th className="p-3 border">Attachment</th>
                            </tr>
                        </thead>

                        <tbody>
                            {tasks.map((task) => (
                                <tr key={task._id}>
                                    <td className="p-3 border">{task.title}</td>
                                    <td className="p-3 border">{task.description}</td>
                                    <td className="p-3 border">{task.status}</td>
                                    <td className="p-3 border">
                                        {task.dueDate
                                            ? new Date(task.dueDate).toLocaleDateString()
                                            : "-"}
                                    </td>
                                    <td className="p-3 border">
                                        {task.imageUrl ? (
                                            <a
                                                href={task.imageUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                <img
                                                    src={task.imageUrl}
                                                    alt="Task attachment"
                                                    className="w-16 h-16 object-cover rounded"
                                                />
                                            </a>
                                        ) : (
                                            "No Image"
                                        )}
                                    </td>
                                </tr>
                            ))}

                            {tasks.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="text-center p-5">
                                        No tasks available
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {/* AI TASK SUMMARIZER PAGE */}
            {isAIPage && (
                <div>
                    <p className="text-gray-600 mb-5">
                        Select any task to generate its AI summary.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {tasks.map((task) => (
                            <div
                                key={task._id}
                                className="bg-white shadow rounded-lg p-5"
                            >
                                <h3 className="text-lg font-bold">
                                    {task.title}
                                </h3>

                                <p className="text-gray-600 mt-2">
                                    {task.description}
                                </p>

                                <p className="text-sm mt-2">
                                    Status: {task.status}
                                </p>

                                <button
                                    type="button"
                                    onClick={() => handleSummarize(task._id)}
                                    disabled={summarizingId !== null}
                                    className="mt-4 bg-purple-600 text-white px-4 py-2 rounded disabled:opacity-50"
                                >
                                    {summarizingId === task._id
                                        ? "Generating..."
                                        : "Summarize This Task"}
                                </button>

                                {summary[task._id] && (
                                    <div className="mt-4 p-4 bg-purple-50 rounded">
                                        <h4 className="font-bold text-purple-700 mb-2">
                                            AI Task Summary
                                        </h4>
                                        <p className="text-gray-700 whitespace-pre-line">
                                            {summary[task._id]}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ))}

                        {tasks.length === 0 && (
                            <p className="text-gray-600">
                                No tasks available for summarization.
                            </p>
                        )}
                    </div>
                </div>
            )}

        </div>
    );
}

export default Task;
