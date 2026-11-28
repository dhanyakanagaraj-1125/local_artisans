import React, { useState } from 'react'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

import Dashboard from './pages/Dashboard'
import Sellers from './pages/Sellers'
import Products from './pages/Products'
import Categories from './pages/Categories'
import Reviews from './pages/Reviews'

function App(){

    const [currentPage, setCurrentPage] = useState('Dashboard')

    function displayPage(){

        if(currentPage === 'Dashboard'){
            return <Dashboard />
        }

        else if(currentPage === 'Sellers'){
            return <Sellers />
        }

        else if(currentPage === 'Products'){
            return <Products />
        }

        else if(currentPage === 'Categories'){
            return <Categories />
        }

        else if(currentPage === 'Reviews'){
            return <Reviews />
        }

    }

    return(
        <div className="min-h-screen bg-gray-100">

            <Navbar page={currentPage} />

            <div className="flex flex-col md:flex-row">

                <Sidebar
                    setPage={setCurrentPage}
                    currentPage={currentPage}
                />

                <main className="flex-1 p-5 md:p-8 min-w-0">

                    {displayPage()}

                </main>

            </div>

        </div>
    )
}

export default App