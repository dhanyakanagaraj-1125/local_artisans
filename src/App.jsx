import React from 'react'

import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

import Dashboard from './pages/Dashboard'
import Sellers from './pages/Sellers'
import Products from './pages/Products'
import Categories from './pages/Categories'
import Reviews from './pages/Reviews'

function App(){

    return(
        <BrowserRouter>

            <div className="min-h-screen bg-gray-100">

                <Navbar />

                <div className="flex flex-col md:flex-row">

                    <Sidebar />

                    <main className="flex-1 p-5 md:p-8 min-w-0">

                        <Routes>

                            <Route path="/" element={<Dashboard />} />

                            <Route path="/sellers" element={<Sellers />} />

                            <Route path="/products" element={<Products />} />

                            <Route path="/categories" element={<Categories />} />

                            <Route path="/reviews" element={<Reviews />} />

                        </Routes>

                    </main>

                </div>

            </div>

        </BrowserRouter>
    )
}

export default App