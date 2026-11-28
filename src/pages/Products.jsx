import React, { useState, useEffect } from 'react'

function Products(){

    const [products, setProducts] = useState([])

    const [name, setName] = useState('')
    const [category, setCategory] = useState('')
    const [price, setPrice] = useState('')

    useEffect(() => {

        const savedProducts = [
            { id: 1, name: 'Clay Pot', category: 'Pottery', price: 450 },
            { id: 2, name: 'Jute Bag', category: 'Handmade Bags', price: 350 }
        ]

        setProducts(savedProducts)

    }, [])

    function addProduct(){

        if(name === '' || category === '' || price === ''){
            alert('Please fill all the fields')
            return
        }

        const newProduct = {
            id: Date.now(),
            name: name,
            category: category,
            price: price
        }

        setProducts([...products, newProduct])

        setName('')
        setCategory('')
        setPrice('')
    }

    function deleteProduct(id){

        setProducts(products.filter((product) => product.id !== id))

    }

    return(
        <div>

            <h1 className="text-3xl font-bold mb-6">
                Product Management
            </h1>

            <div className="bg-white p-6 rounded-xl shadow-md max-w-xl">

                <h2 className="text-xl font-bold mb-4">
                    Add New Product
                </h2>

                <input
                    type="text"
                    placeholder="Product Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border p-3 w-full rounded-lg mb-4"
                />

                <input
                    type="text"
                    placeholder="Product Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="border p-3 w-full rounded-lg mb-4"
                />

                <input
                    type="number"
                    placeholder="Product Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="border p-3 w-full rounded-lg mb-4"
                />

                <button
                    onClick={addProduct}
                    className="bg-green-800 text-white px-6 py-3 rounded-lg hover:bg-green-700"
                >
                    Add Product
                </button>

            </div>

            <h2 className="text-2xl font-bold mt-8 mb-4">
                Available Products
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                {products.map((product) => (

                    <div key={product.id} className="bg-white p-5 rounded-xl shadow-md">

                        <h3 className="font-bold text-lg">
                            📦 {product.name}
                        </h3>

                        <p className="text-gray-500 mt-2">
                            {product.category}
                        </p>

                        <p className="text-green-800 font-bold mt-2">
                            ₹{product.price}
                        </p>

                        <button
                            onClick={() => deleteProduct(product.id)}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg mt-4"
                        >
                            Delete
                        </button>

                    </div>

                ))}

            </div>

        </div>
    )
}

export default Products