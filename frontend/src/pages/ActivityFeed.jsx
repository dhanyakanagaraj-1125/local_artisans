
import { useEffect, useState } from "react";
import socket from "../services/socket";

function ActivityFeed() {
    const [activities, setActivities] = useState([]);
    const [connected, setConnected] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch saved activities
    useEffect(() => {
        const fetchActivities = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5000/api/tasks/activity",
                    {
                        credentials: "include"
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Unable to fetch activities");
                }

                if (data.success) {
                    setActivities(data.activities || []);
                }
            } catch (err) {
                console.error("Activity fetch error:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchActivities();
    }, []);

    // Socket.IO live activities
    useEffect(() => {
        const handleConnect = () => {
            setConnected(true);
            console.log("Activity socket connected:", socket.id);
        };

        const handleDisconnect = () => {
            setConnected(false);
        };

        const addLiveActivity = (data, eventName) => {
            const activity = {
                ...data,
                eventName,
                id: `${data.taskId}-${eventName}-${Date.now()}`
            };

            setActivities((prev) => [activity, ...prev]);
        };

        const handleTaskCreated = (data) => {
            addLiveActivity(data, "Task Created");
        };

        const handleTaskUpdated = (data) => {
            addLiveActivity(data, "Task Updated");
        };

        const handleTaskDeleted = (data) => {
            addLiveActivity(data, "Task Deleted");
        };

        socket.on("connect", handleConnect);
        socket.on("disconnect", handleDisconnect);

        socket.on("taskCreated", handleTaskCreated);
        socket.on("taskUpdated", handleTaskUpdated);
        socket.on("taskDeleted", handleTaskDeleted);

        socket.connect();

        setConnected(socket.connected);

        return () => {
            socket.off("connect", handleConnect);
            socket.off("disconnect", handleDisconnect);

            socket.off("taskCreated", handleTaskCreated);
            socket.off("taskUpdated", handleTaskUpdated);
            socket.off("taskDeleted", handleTaskDeleted);
        };
    }, []);

    const getActivityColor = (eventName) => {
        if (eventName === "Task Created") {
            return "text-green-600 bg-green-50";
        }

        if (eventName === "Task Updated") {
            return "text-blue-600 bg-blue-50";
        }

        if (eventName === "Task Deleted") {
            return "text-red-600 bg-red-50";
        }

        return "text-gray-600 bg-gray-50";
    };

    return (
        <div className="w-full p-6">

            <div className="flex justify-between items-center flex-wrap gap-3 mb-6">
                <div>
                    <h1 className="text-2xl font-bold">
                        Live Workspace Activity
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Real-time updates from your workspace
                    </p>
                </div>

                <span className={`px-3 py-2 rounded-full text-sm ${
                    connected
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                }`}>
                    {connected ? "Connected" : "Disconnected"}
                </span>
            </div>

            <div className="bg-white border rounded-lg p-4 mb-5">
                <p className="text-gray-500 text-sm">
                    Total Activities
                </p>

                <h2 className="text-2xl font-bold mt-1">
                    {activities.length}
                </h2>
            </div>

            {loading ? (
                <div className="text-center p-8">
                    Loading activities...
                </div>
            ) : error ? (
                <div className="bg-red-50 text-red-600 p-4 rounded-lg">
                    {error}
                </div>
            ) : activities.length === 0 ? (
                <div className="bg-white border rounded-lg p-8 text-center">
                    <h2 className="font-semibold text-lg">
                        No activities yet
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Create, update or delete a task to see activity.
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {activities.map((activity) => {
                        const eventName = activity.eventName ||
                            activity.action?.replace("TASK_", "Task ")
                                .toLowerCase()
                                .replace(/\b\w/g, (char) => char.toUpperCase());

                        return (
                            <div
                                key={activity.id}
                                className="bg-white border rounded-lg p-4 shadow-sm"
                            >
                                <div className="flex justify-between items-center flex-wrap gap-2">
                                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                        getActivityColor(eventName)
                                    }`}>
                                        {eventName}
                                    </span>

                                    <span className="text-xs text-gray-500">
                                        {activity.createdAt
                                            ? new Date(activity.createdAt).toLocaleString()
                                            : "Just now"}
                                    </span>
                                </div>

                                <p className="mt-3 text-gray-700">
                                    {activity.user?.name || "User"}{" "}
                                    {eventName.toLowerCase()}:{" "}
                                    <strong>
                                        {activity.taskTitle || "Task"}
                                    </strong>
                                </p>

                                <p className="text-sm text-gray-500 mt-2">
                                    Role: {activity.user?.role || "User"}
                                </p>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default ActivityFeed;
