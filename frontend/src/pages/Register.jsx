
import React, { useState } from "react";
import { registerUser } from "../services/userApi";

function Register() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "customer"
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = await registerUser({
                name: formData.name,
                email: formData.email,
                password: formData.password
            });

            alert(data.message);

            setFormData({
                name: "",
                email: "",
                password: "",
                role: "customer"
            });
        } catch (error) {
            alert(error.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 shadow-lg rounded-lg">
            <h2 className="text-2xl font-bold mb-5">Register</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                    required
                />

                <div>
    <label className="block mb-1 font-medium">
        Register As
    </label>

    <select
        name="role"
        value={formData.role}
        onChange={handleChange}
        className="w-full border p-2 rounded bg-white cursor-pointer"
    >
        <option value="customer">Customer</option>
    </select>
</div>

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white p-2 rounded"
                >
                    Register
                </button>
            </form>
        </div>
    );
}

export default Register;
