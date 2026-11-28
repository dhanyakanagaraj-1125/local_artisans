import React from 'react'

function ReviewCard({ customer, product, rating, comment }){

    return(
        <div className="bg-white p-5 rounded-xl shadow-md hover:shadow-lg">

            <div className="flex justify-between items-center">

                <h2 className="font-bold text-lg">
                    👤 {customer}
                </h2>

                <p className="text-yellow-500">
                    {'⭐'.repeat(rating)}
                </p>

            </div>

            <p className="text-green-800 font-semibold mt-3">
                {product}
            </p>

            <p className="text-gray-600 mt-2">
                {comment}
            </p>

        </div>
    )
}

export default ReviewCard