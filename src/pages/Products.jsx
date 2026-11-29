
import React from 'react'

function Products() {

    const products = [
        { id: 1, name: "Handmade Pottery", price: 450 },
        { id: 2, name: "Jute Handbag", price: 350 },
        { id: 3, name: "Wooden Craft", price: 650 },
        { id: 4, name: "Handmade Necklace", price: 250 }
    ]

    return (
        <div>

            <h1 className="text-2xl font-bold mb-5">
                Handmade Products
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {products.map((product) => (
                    <div
                        key={product.id}
                        className="bg-white p-5 rounded-xl shadow"
                    >
                        <h2 className="font-bold text-lg">
                            {product.name}
                        </h2>

                        <p>Price: ₹{product.price}</p>
                    </div>
                ))}

            </div>

        </div>
    )
}

export default Products
