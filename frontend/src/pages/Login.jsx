
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/userApi";
import { connectSocket } from "../services/socket";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await loginUser({
                email,
                password
            });

            const user = response.user;

            if (!user || !user.role) {
                throw new Error("User role was not returned by the server");
            }

            localStorage.setItem("userRole", user.role);
            localStorage.setItem("user", JSON.stringify(user));

            window.dispatchEvent(new Event("userLogin"));

            connectSocket();

            alert(`Login successful! Welcome ${user.name}`);

            if (user.role === "admin") {
                navigate("/tasks/view");
            } else if (user.role === "customer") {
                navigate("/tasks/view");
            } else {
                navigate("/");
            }

        } catch (error) {
            console.error("Login error:", error);

            alert(
                error.response?.data?.message ||
                error.message ||
                "Login failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full px-4">
            <form
                onSubmit={handleLogin}
                className="max-w-md mx-auto mt-10 p-6 shadow-lg rounded-lg space-y-4 bg-white"
            >
                <h2 className="text-2xl font-bold">
                    Artisan Marketplace Login
                </h2>

                <input
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border p-3 rounded"
                    required
                />

                <input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border p-3 rounded"
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
        </div>
    );
}

export default Login;
