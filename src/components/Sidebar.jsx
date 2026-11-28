import React from 'react'
import { Link, useLocation } from 'react-router-dom'

function Sidebar(){

    const location = useLocation()

    const menu = [
        { name: 'Dashboard', path: '/', icon: '🏠' },
        { name: 'Sellers', path: '/sellers', icon: '👨‍🌾' },
        { name: 'Products', path: '/products', icon: '📦' },
        { name: 'Categories', path: '/categories', icon: '🏷️' },
        { name: 'Reviews', path: '/reviews', icon: '⭐' }
    ]

    return(
        <aside className="bg-green-950 text-white w-full md:w-64 md:min-h-screen p-5">

            <h2 className="text-xl font-bold mb-6">
                Marketplace
            </h2>

            {menu.map((item, index) => (

                <Link
                    key={index}
                    to={item.path}
                    className={`block p-3 mb-3 rounded-lg
                    ${location.pathname === item.path
                    ? 'bg-green-700'
                    : 'hover:bg-green-800'}`}
                >

                    <span className="mr-3">
                        {item.icon}
                    </span>

                    {item.name}

                </Link>

            ))}

        </aside>
    )
}

export default Sidebar