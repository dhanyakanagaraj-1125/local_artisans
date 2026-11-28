import React, { useState } from 'react'

function Sellers(){

    const [sellers, setSellers] = useState([])

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [location, setLocation] = useState('')

    function addSeller(){

        if(name === '' || email === '' || location === ''){
            alert('Please fill all the fields')
            return
        }

        const newSeller = {
            id: Date.now(),
            name: name,
            email: email,
            location: location
        }

        setSellers([...sellers, newSeller])

        setName('')
        setEmail('')
        setLocation('')
    }

    function deleteSeller(id){

        setSellers(sellers.filter((seller) => seller.id !== id))

    }

    return(
        <div>

            <h1 className="text-3xl font-bold mb-6">
                Seller Management
            </h1>

            <div className="bg-white p-6 rounded-xl shadow-md max-w-xl">

                <h2 className="text-xl font-bold mb-4">
                    Register New Seller
                </h2>

                <input
                    type="text"
                    placeholder="Seller Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border p-3 w-full rounded-lg mb-4"
                />

                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border p-3 w-full rounded-lg mb-4"
                />

                <input
                    type="text"
                    placeholder="Seller Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="border p-3 w-full rounded-lg mb-4"
                />

                <button
                    onClick={addSeller}
                    className="bg-green-800 text-white px-6 py-3 rounded-lg hover:bg-green-700"
                >
                    Register Seller
                </button>

            </div>

            <h2 className="text-2xl font-bold mt-8 mb-4">
                Registered Sellers
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {sellers.map((seller) => (

                    <div key={seller.id} className="bg-white p-5 rounded-xl shadow">

                        <h3 className="font-bold text-lg">
                            👨‍🌾 {seller.name}
                        </h3>

                        <p className="text-gray-600">
                            {seller.email}
                        </p>

                        <p className="text-gray-600">
                            📍 {seller.location}
                        </p>

                        <button
                            onClick={() => deleteSeller(seller.id)}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg mt-3"
                        >
                            Delete Seller
                        </button>

                    </div>

                ))}

            </div>

        </div>
    )
}

export default Sellers