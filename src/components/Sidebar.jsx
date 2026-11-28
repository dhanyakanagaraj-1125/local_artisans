import React from 'react'

function Sidebar({ setPage, currentPage }){

    const menu = [
        { name: 'Dashboard', icon: '🏠' },
        { name: 'Sellers', icon: '👨‍🌾' },
        { name: 'Products', icon: '📦' },
        { name: 'Categories', icon: '🏷️' },
        { name: 'Reviews', icon: '⭐' }
    ]

    return(
        <aside className="bg-green-950 text-white w-full md:w-64 md:min-h-screen p-5">

            <h2 className="text-xl font-bold mb-6">
                Marketplace
            </h2>

            {menu.map((item, index) => (

                <div
                    key={index}
                    onClick={() => setPage(item.name)}
                    className={`p-3 mb-3 rounded-lg cursor-pointer hover:bg-green-700
                    ${currentPage === item.name ? 'bg-green-700' : ''}`}
                >

                    <span className="mr-3">{item.icon}</span>
                    {item.name}

                </div>

            ))}

        </aside>
    )
}

export default Sidebar