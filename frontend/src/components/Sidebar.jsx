
import React from 'react'
import { Link } from 'react-router-dom'

function Sidebar() {

    return (
        <aside className="bg-white p-5 w-full md:w-60 shadow">

            <h2 className="text-xl font-bold mb-5">
                Menu
            </h2>

            <nav className="flex flex-col gap-5">

                <Link to="/">🏠 Dashboard</Link>

                <Link to="/sellers">👨‍🎨 Sellers</Link>

                <Link to="/products">🛍️ Products</Link>

                <Link to="/categories">📦 Categories</Link>

                <Link to="/reviews">⭐ Reviews</Link>

            </nav>

        </aside>
    )
}

export default Sidebar
