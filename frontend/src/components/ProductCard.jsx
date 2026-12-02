import React from 'react'

function ProductCard({ name, category, price, image }){

    return(
        <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl">

            <img
                src={image}
                alt={name}
                className="w-full h-44 object-cover rounded-lg"
            />

            <h2 className="text-xl font-bold mt-3">
                {name}
            </h2>

            <p className="text-gray-500 mt-1">
                {category}
            </p>

            <div className="flex justify-between items-center mt-4">

                <p className="text-green-800 font-bold text-lg">
                    ₹{price}
                </p>

                <button className="bg-green-800 text-white px-4 py-2 rounded-lg hover:bg-green-700">
                    View Product
                </button>

            </div>

        </div>
    )
}

export default ProductCard