import React, { useState } from 'react'

function Categories(){

    const [selectedCategory, setSelectedCategory] = useState('All')

    const categories = [
        {
            name: 'Pottery',
            icon: '🏺',
            description: 'Traditional handmade clay products'
        },
        {
            name: 'Textiles',
            icon: '🧵',
            description: 'Handwoven fabrics and sarees'
        },
        {
            name: 'Jewellery',
            icon: '💍',
            description: 'Beautiful handmade jewellery'
        },
        {
            name: 'Wood Crafts',
            icon: '🪵',
            description: 'Traditional wooden handicrafts'
        },
        {
            name: 'Home Decor',
            icon: '🏡',
            description: 'Creative handmade home decorations'
        },
        {
            name: 'Handmade Bags',
            icon: '👜',
            description: 'Eco-friendly handmade bags'
        }
    ]

    const filteredCategories = selectedCategory === 'All'
        ? categories
        : categories.filter((category) => category.name === selectedCategory)

    return(
        <div>

            <h1 className="text-3xl font-bold mb-6">
                Handmade Product Categories
            </h1>

            <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border p-3 rounded-lg bg-white mb-6"
            >

                <option value="All">All Categories</option>

                {categories.map((category) => (

                    <option key={category.name} value={category.name}>
                        {category.name}
                    </option>

                ))}

            </select>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                {filteredCategories.map((category) => (

                    <div key={category.name} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg">

                        <h2 className="text-4xl mb-4">
                            {category.icon}
                        </h2>

                        <h3 className="text-xl font-bold">
                            {category.name}
                        </h3>

                        <p className="text-gray-500 mt-2">
                            {category.description}
                        </p>

                    </div>

                ))}

            </div>

        </div>
    )
}

export default Categories