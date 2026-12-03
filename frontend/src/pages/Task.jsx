
import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks";

function Task() {

    const [tasks, setTasks] = useState([]);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        status: "pending",
        dueDate: "",
        user: ""
    });

    const [file, setFile] = useState(null);
    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(false);

    // GET - Fetch all tasks
    const fetchTasks = async () => {
        try {
            const response = await axios.get(API_URL);
            setTasks(response.data);
        } catch (error) {
            console.log(error);
            alert("Error fetching tasks");
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Handle image selection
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

    // POST - Add / PUT - Update task
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const data = new FormData();

            data.append("title", formData.title.trim());
            data.append("description", formData.description.trim());
            data.append("status", formData.status);
            data.append("dueDate", formData.dueDate);
            data.append("user", formData.user);

            if (file) {
                data.append("file", file);
            }

            if (editId) {
                await axios.put(`${API_URL}/${editId}`, data);
                alert("Task updated successfully");
            } else {
                await axios.post(API_URL, data);
                alert("Task added successfully");
            }

            handleCancel();
            await fetchTasks();

        } catch (error) {
            console.log(error);
            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    };

    // Edit task
    const handleEdit = (task) => {
        setFormData({
            title: task.title || "",
            description: task.description || "",
            status: task.status || "pending",
            dueDate: task.dueDate
                ? task.dueDate.substring(0, 10)
                : "",
            user: task.user?._id || task.user || ""
        });

        setEditId(task._id);
        setFile(null);
    };

    // Cancel update
    const handleCancel = () => {
        setEditId(null);

        setFormData({
            title: "",
            description: "",
            status: "pending",
            dueDate: "",
            user: ""
        });

        setFile(null);
    };

    // DELETE task
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        try {
            await axios.delete(`${API_URL}/${id}`);

            alert("Task deleted successfully");

            fetchTasks();

        } catch (error) {
            console.log(error);
            alert("Error deleting task");
        }
    };

    return (
        <div className="w-full p-6 md:p-8">

            <h1 className="text-3xl font-bold mb-6">
                Task Management
            </h1>

            {/* Task Form */}
            <div className="bg-white shadow-md rounded-lg p-6 mb-8">

                <h2 className="text-xl font-semibold mb-5">
                    {editId ? "Update Task" : "Add New Task"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        <input
                            type="text"
                            name="title"
                            placeholder="Enter Task Title"
                            value={formData.title}
                            onChange={handleChange}
                            className="border p-3 rounded"
                            required
                        />

                        <input
                            type="text"
                            name="user"
                            placeholder="Enter MongoDB User ID"
                            value={formData.user}
                            onChange={handleChange}
                            className="border p-3 rounded"
                            required
                        />

                        <input
                            type="date"
                            name="dueDate"
                            value={formData.dueDate}
                            onChange={handleChange}
                            className="border p-3 rounded"
                        />

                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="border p-3 rounded"
                        >
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                        </select>

                    </div>

                    <textarea
                        name="description"
                        placeholder="Enter Task Description"
                        value={formData.description}
                        onChange={handleChange}
                        className="border p-3 rounded w-full mt-4"
                        rows="4"
                        required
                    />

                    <div className="mt-4">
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

                    <div className="flex gap-3 mt-5">

                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading
                                ? "Please wait..."
                                : editId
                                    ? "Update Task"
                                    : "Add Task"}
                        </button>

                        {editId && (
                            <button
                                type="button"
                                onClick={handleCancel}
                                className="bg-gray-500 text-white px-6 py-3 rounded"
                            >
                                Cancel
                            </button>
                        )}

                    </div>

                </form>
            </div>

            {/* Task List */}
            <h2 className="text-2xl font-bold mb-4">
                Available Tasks
            </h2>

            <div className="overflow-x-auto bg-white rounded-lg shadow">

                <table className="w-full border-collapse">

                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3 border">Title</th>
                            <th className="p-3 border">Description</th>
                            <th className="p-3 border">Status</th>
                            <th className="p-3 border">Due Date</th>
                            <th className="p-3 border">Attachment</th>
                            <th className="p-3 border">Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {tasks.map((task) => (

                            <tr key={task._id}>

                                <td className="p-3 border">
                                    {task.title}
                                </td>

                                <td className="p-3 border">
                                    {task.description}
                                </td>

                                <td className="p-3 border">
                                    {task.status}
                                </td>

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

                                <td className="p-3 border">

                                    <div className="flex gap-2">

                                        <button
                                            onClick={() => handleEdit(task)}
                                            className="bg-yellow-500 text-white px-3 py-2 rounded"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(task._id)}
                                            className="bg-red-600 text-white px-3 py-2 rounded"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))}

                        {tasks.length === 0 && (
                            <tr>
                                <td
                                    colSpan="6"
                                    className="text-center p-5"
                                >
                                    No tasks available
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Task;
