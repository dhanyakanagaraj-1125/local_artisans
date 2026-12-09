
import { useEffect, useState } from "react";
import axios from "axios";
import socket from "../services/socket";

function NotificationBell() {
    const [notifications, setNotifications] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false);

    const unreadCount = notifications.filter(
        (item) => !item.isRead
    ).length;

    const fetchNotifications = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5000/api/notifications",
                { withCredentials: true }
            );

            const result = response.data;
            setNotifications(
                Array.isArray(result)
                    ? result
                    : result.notifications || result.data || []
            );
        } catch (error) {
            console.error("Notification fetch error:", error);
        }
    };

    useEffect(() => {
        fetchNotifications();

        const handleNewNotification = (notification) => {
            setNotifications((previous) => [
                notification,
                ...previous
            ]);
        };

        socket.on("notificationReceived", handleNewNotification);

        return () => {
            socket.off("notificationReceived", handleNewNotification);
        };
    }, []);

    const markAsRead = async (id) => {
        try {
            await axios.patch(
                `http://localhost:5000/api/notifications/${id}/read`,
                {},
                { withCredentials: true }
            );

            setNotifications((previous) =>
                previous.map((item) =>
                    item._id === id
                        ? { ...item, isRead: true }
                        : item
                )
            );
        } catch (error) {
            console.error("Mark notification read error:", error);
        }
    };

    const markAllAsRead = async () => {
        try {
            await axios.patch(
                "http://localhost:5000/api/notifications/read-all",
                {},
                { withCredentials: true }
            );

            setNotifications((previous) =>
                previous.map((item) => ({
                    ...item,
                    isRead: true
                }))
            );
        } catch (error) {
            console.error("Mark all read error:", error);
        }
    };

    return (
        <div className="relative">
            <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative rounded bg-blue-600 px-4 py-2 text-white"
            >
                Notifications
                {unreadCount > 0 && (
                    <span className="ml-2 rounded-full bg-red-600 px-2 py-1 text-xs">
                        {unreadCount}
                    </span>
                )}
            </button>

            {showNotifications && (
                <div className="absolute right-0 z-50 mt-2 w-80 rounded-lg border bg-white p-4 shadow-lg">
                    <div className="mb-3 flex justify-between">
                        <h2 className="font-bold">Notifications</h2>
                        <button
                            onClick={markAllAsRead}
                            className="text-sm text-blue-600"
                        >
                            Mark all read
                        </button>
                    </div>

                    {notifications.length === 0 ? (
                        <p className="text-gray-500">
                            No notifications yet.
                        </p>
                    ) : (
                        <div className="max-h-80 space-y-2 overflow-y-auto">
                            {notifications.map((item) => (
                                <div
                                    key={item._id}
                                    onClick={() => markAsRead(item._id)}
                                    className={`cursor-pointer rounded p-3 ${
                                        item.isRead
                                            ? "bg-gray-100"
                                            : "bg-blue-50"
                                    }`}
                                >
                                    <p className="text-sm">
                                        {item.message}
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">
                                        {new Date(item.createdAt).toLocaleString()}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default NotificationBell;
