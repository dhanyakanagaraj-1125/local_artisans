
import { useEffect, useState } from "react";
import axios from "axios";
import socket from "../services/socket";

function Chat() {
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Load available chat users
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get(
                    "http://localhost:5000/api/users/chat-users",
                    { withCredentials: true }
                );

                setUsers(response.data.users || []);
            } catch (error) {
                console.error("Chat users error:", error);
            }
        };

        fetchUsers();
    }, []);

    // Load conversation when a user is selected
    useEffect(() => {
        if (!selectedUser) {
            setMessages([]);
            return;
        }

        const fetchMessages = async () => {
            setLoading(true);

            try {
                const response = await axios.get(
                    `http://localhost:5000/api/messages/${selectedUser._id}`,
                    { withCredentials: true }
                );

                setMessages(response.data.messages || response.data.data || []);
            } catch (error) {
                console.error("Message loading error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchMessages();
    }, [selectedUser]);

    // Receive live messages
    useEffect(() => {
        const handleMessage = (newMessage) => {
            setMessages((previous) => {
                const alreadyExists = previous.some(
                    (item) => item._id === newMessage._id
                );

                if (alreadyExists) return previous;

                return [...previous, newMessage];
            });
        };

        socket.on("messageReceived", handleMessage);

        return () => {
            socket.off("messageReceived", handleMessage);
        };
    }, []);

    // Send message
    const sendMessage = () => {
        if (!selectedUser || !message.trim()) return;

        if (!socket.connected) {
            alert("Socket is not connected. Please login again.");
            return;
        }

        socket.emit(
            "sendMessage",
            {
                recipientId: selectedUser._id,
                message: message.trim()
            },
            (response) => {
                if (response?.success) {
                    setMessage("");
                } else {
                    alert(response?.message || "Message sending failed");
                }
            }
        );
    };

    return (
        <div className="flex h-[80vh] w-full gap-4 p-4">

            {/* Users List */}
            <div className="w-1/3 overflow-y-auto rounded-lg border bg-white p-4">
                <h2 className="mb-4 text-xl font-bold">Chat Users</h2>

                {users.length === 0 ? (
                    <p className="text-gray-500">No users available</p>
                ) : (
                    users.map((user) => (
                        <button
                            key={user._id}
                            onClick={() => setSelectedUser(user)}
                            className={`mb-2 w-full rounded-lg p-3 text-left ${
                                selectedUser?._id === user._id
                                    ? "bg-blue-100"
                                    : "bg-gray-100 hover:bg-gray-200"
                            }`}
                        >
                            <p className="font-semibold">{user.name}</p>
                            <p className="text-sm text-gray-500">
                                {user.role}
                            </p>
                        </button>
                    ))
                )}
            </div>

            {/* Chat Window */}
            <div className="flex flex-1 flex-col rounded-lg border bg-white p-4">

                {selectedUser ? (
                    <>
                        <h2 className="border-b pb-3 text-xl font-bold">
                            {selectedUser.name}
                        </h2>

                        <div className="flex-1 space-y-3 overflow-y-auto py-4">
                            {loading ? (
                                <p>Loading messages...</p>
                            ) : messages.length === 0 ? (
                                <p className="text-center text-gray-500">
                                    No messages yet. Start a conversation!
                                </p>
                            ) : (
                                messages.map((item) => {
                                    const senderId =
                                        item.sender?._id || item.sender?.id;

                                    const isMine =
                                        String(senderId) !==
                                        String(selectedUser._id);

                                    return (
                                        <div
                                            key={item._id}
                                            className={`flex ${
                                                isMine
                                                    ? "justify-end"
                                                    : "justify-start"
                                            }`}
                                        >
                                            <div
                                                className={`max-w-[75%] rounded-lg p-3 ${
                                                    isMine
                                                        ? "bg-blue-600 text-white"
                                                        : "bg-gray-200 text-gray-900"
                                                }`}
                                            >
                                                <p>{item.message}</p>
                                                <p className="mt-1 text-xs opacity-70">
                                                    {item.createdAt
                                                        ? new Date(
                                                            item.createdAt
                                                        ).toLocaleTimeString()
                                                        : ""}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>

                        <div className="flex gap-2 border-t pt-3">
                            <input
                                type="text"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") sendMessage();
                                }}
                                placeholder="Type a message..."
                                maxLength={1000}
                                className="flex-1 rounded-lg border p-3 outline-none"
                            />

                            <button
                                onClick={sendMessage}
                                disabled={!message.trim()}
                                className="rounded-lg bg-blue-600 px-5 text-white disabled:opacity-50"
                            >
                                Send
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="flex flex-1 items-center justify-center text-gray-500">
                        Select a user to start chatting
                    </div>
                )}
            </div>
        </div>
    );
}

export default Chat;
