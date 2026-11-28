import React from 'react'
import StatsCard from '../components/StatsCard'
import ProductCard from '../components/ProductCard'

function Dashboard(){

    return(
        <div>

            <h1 className="text-3xl font-bold text-gray-800">
                Dashboard Overview
            </h1>

            <p className="text-gray-500 mt-2">
                Welcome to Local Artisans Marketplace!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

                <StatsCard
                    title="Total Sellers"
                    value="128"
                    icon="👨‍🌾"
                />

                <StatsCard
                    title="Total Products"
                    value="356"
                    icon="📦"
                />

                <StatsCard
                    title="Total Orders"
                    value="89"
                    icon="🛍️"
                />

                <StatsCard
                    title="Customer Rating"
                    value="4.8"
                    icon="⭐"
                />

            </div>

            <h2 className="text-2xl font-bold mt-10 mb-5">
                Featured Handmade Products
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                <ProductCard
                    name="Terracotta Pottery"
                    category="Home Decor"
                    price="450"
                    image="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=500"
                />

                <ProductCard
                    name="Handmade Jute Bag"
                    category="Accessories"
                    price="350"
                    image="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500"
                />

                <ProductCard
                    name="Wooden Handicraft"
                    category="Wood Crafts"
                    price="650"
                    image="https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=500"
                />

            </div>

        </div>
    )
}

export default Dashboard