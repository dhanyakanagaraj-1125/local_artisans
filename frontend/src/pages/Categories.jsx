
import React from 'react'

function Categories() {

    const categories = [
        "Pottery",
        "Wood Crafts",
        "Handmade Jewellery",
        "Textiles",
        "Accessories",
        "Paintings"
    ]

    return (
        <div>

            <h1 className="text-2xl font-bold mb-5">
                Product Categories
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

                {categories.map((category, index) => (
                    <div
                        key={index}
                        className="bg-white p-6 rounded-xl shadow"
                    >
                        <h2 className="font-bold">
                            {category}
                        </h2>
                    </div>
                ))}

            </div>

        </div>
    )
}

export default Categories
