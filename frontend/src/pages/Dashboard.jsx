
import React from 'react'

function Dashboard() {

    return (
        <div>

            <h1 className="text-3xl font-bold mb-5">
                Welcome to ArtisanHub 👋
            </h1>

            <p className="text-gray-600 mb-6">
                Connect local artisans with customers.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="font-bold">Artisan Sellers</h2>
                    <p className="text-3xl mt-3">👨‍🎨</p>
                    <p>Manage local sellers</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="font-bold">Products</h2>
                    <p className="text-3xl mt-3">🛍️</p>
                    <p>Explore handmade products</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="font-bold">Customer Reviews</h2>
                    <p className="text-3xl mt-3">⭐</p>
                    <p>View customer feedback</p>
                </div>

            </div>

        </div>
    )
}

export default Dashboard
