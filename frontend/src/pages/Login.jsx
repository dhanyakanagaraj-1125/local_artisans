
import { useState } from "react";
import { loginUser } from "../services/UserApi";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await loginUser({
                email: email,
                password: password
            });

            alert(response.message);

        } catch (error) {
            alert(error.response?.data?.message || error.message);
        }
    };

    return (
        <form onSubmit={handleLogin}>
            <h2>Artisan Marketplace Login</h2>

            <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />

            <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />

            <button type="submit">Login</button>
        </form>
    );
}

export default Login;
