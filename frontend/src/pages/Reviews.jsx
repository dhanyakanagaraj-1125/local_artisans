
import React from 'react'

function Reviews() {

    const reviews = [
        { id: 1, name: "Arun", review: "Beautiful handmade pottery!", rating: 5 },
        { id: 2, name: "Priya", review: "Excellent quality products.", rating: 4 },
        { id: 3, name: "Kavin", review: "Amazing traditional crafts.", rating: 5 }
    ]

    return (
        <div>

            <h1 className="text-2xl font-bold mb-5">
                Customer Reviews
            </h1>

            {reviews.map((item) => (
                <div
                    key={item.id}
                    className="bg-white p-5 rounded-xl shadow mb-4"
                >
                    <h2 className="font-bold">{item.name}</h2>

                    <p>{item.review}</p>

                    <p className="text-yellow-500">
                        {"⭐".repeat(item.rating)}
                    </p>
                </div>
            ))}

        </div>
    )
}

export default Reviews
