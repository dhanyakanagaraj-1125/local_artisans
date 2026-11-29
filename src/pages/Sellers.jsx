
import React from 'react'
import { useState } from 'react'
import api from '../components/Api'

const Sellers = () => {

    const [sellers, setSellers] = useState([])
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [editId, setEditId] = useState(null)
    const [error, setError] = useState("")

    // Get Sellers
    const getSellers = async () => {
        try {
            const response = await api.get("/users")
            setSellers(response.data)
            setError("")
        }
        catch (error) {
            console.error("Error fetching sellers:", error)
            setError("Error fetching sellers")
        }
    }

    // Add Seller
    const addSeller = async () => {

        if (name.trim() === "" || email.trim() === "") {
            alert("Please enter name and email")
            return
        }

        try {
            const response = await api.post("/users", {
                name: name,
                email: email
            })

            setSellers([...sellers, response.data])
            setName("")
            setEmail("")
            setError("")
        }
        catch (error) {
            console.error("Error adding seller:", error)
            setError("Error adding seller")
        }
    }

    // Edit Seller
    const editSeller = (seller) => {
        setEditId(seller.id)
        setName(seller.name)
        setEmail(seller.email)
    }

    // Update Seller
    const updateSeller = async () => {
        try {
            const response = await api.put(`/users/${editId}`, {
                name: name,
                email: email
            })

            setSellers(
                sellers.map((seller) =>
                    seller.id === editId ? response.data : seller
                )
            )

            setEditId(null)
            setName("")
            setEmail("")
            setError("")
        }
        catch (error) {
            console.error("Error updating seller:", error)
            setError("Error updating seller")
        }
    }

    return (
        <div className="p-5">

            <h1 className="text-2xl font-bold mb-5">
                Artisan Seller Management
            </h1>

            <button
                onClick={getSellers}
                className="bg-blue-600 text-white px-4 py-2 rounded"
            >
                Get Sellers
            </button>

            <br /><br />

            <input
                type="text"
                placeholder="Enter seller name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border p-2 rounded mr-2 mb-2"
            />

            <input
                type="email"
                placeholder="Enter seller email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border p-2 rounded mr-2 mb-2"
            />

            <br /><br />

            {editId === null ? (
                <button
                    onClick={addSeller}
                    className="bg-green-700 text-white px-4 py-2 rounded"
                >
                    Add Seller
                </button>
            ) : (
                <button
                    onClick={updateSeller}
                    className="bg-orange-500 text-white px-4 py-2 rounded"
                >
                    Update Seller
                </button>
            )}

            {error && (
                <p className="text-red-600 mt-3">{error}</p>
            )}

            <hr className="my-5" />

            <h2 className="text-xl font-bold mb-4">
                Seller List
            </h2>

            <ul>
                {sellers.map((seller) => (
                    <li
                        key={seller.id}
                        className="bg-white p-4 rounded shadow mb-3"
                    >
                        <p><b>ID:</b> {seller.id}</p>
                        <p><b>Name:</b> {seller.name}</p>
                        <p><b>Email:</b> {seller.email}</p>

                        <button
                            onClick={() => editSeller(seller)}
                            className="bg-gray-700 text-white px-3 py-1 rounded mt-2"
                        >
                            Edit
                        </button>
                    </li>
                ))}
            </ul>

        </div>
    )
}

export default Sellers
