import React from 'react'

function Navbar({ page }){

    return(
        <nav className="bg-green-800 p-4 text-white flex justify-between items-center">

            <h1 className="text-2xl font-bold">
                🧶 ArtisanHub
            </h1>

            <h2 className="text-lg font-semibold">
                {page}
            </h2>

            <div className="flex gap-4">
                <span>🔔</span>
                <span>👤</span>
            </div>

        </nav>
    )
}

export default Navbar