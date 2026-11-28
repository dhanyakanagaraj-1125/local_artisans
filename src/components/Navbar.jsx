import React from 'react'

function Navbar(){

    return(
        <nav className="bg-green-800 text-white p-4 flex justify-between items-center shadow-md">

            <h1 className="text-2xl font-bold">
                🧶 ArtisanHub
            </h1>

            <div className="flex items-center gap-5">

                <span>🔔</span>

                <span>👤</span>

                <span className="font-semibold hidden sm:block">
                    Admin
                </span>

            </div>

        </nav>
    )
}

export default Navbar