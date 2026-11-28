import React, { useState } from 'react'
import ReviewCard from '../components/ReviewCard'

function Reviews(){

    const [reviews, setReviews] = useState([
        {
            id: 1,
            customer: 'Arun',
            product: 'Clay Pot',
            rating: 5,
            comment: 'Beautiful handmade product. Excellent quality!'
        },
        {
            id: 2,
            customer: 'Priya',
            product: 'Jute Bag',
            rating: 4,
            comment: 'Very nice design and eco-friendly product.'
        }
    ])

    const [customer, setCustomer] = useState('')
    const [product, setProduct] = useState('')
    const [rating, setRating] = useState('5')
    const [comment, setComment] = useState('')

    function addReview(){

        if(customer === '' || product === '' || comment === ''){
            alert('Please fill all the fields')
            return
        }

        const newReview = {
            id: Date.now(),
            customer: customer,
            product: product,
            rating: Number(rating),
            comment: comment
        }

        setReviews([...reviews, newReview])

        setCustomer('')
        setProduct('')
        setRating('5')
        setComment('')
    }

    return(
        <div>

            <h1 className="text-3xl font-bold mb-6">
                Customer Reviews
            </h1>

            <div className="bg-white p-6 rounded-xl shadow-md max-w-xl">

                <h2 className="text-xl font-bold mb-4">
                    Add Customer Review
                </h2>

                <input
                    type="text"
                    placeholder="Customer Name"
                    value={customer}
                    onChange={(e) => setCustomer(e.target.value)}
                    className="border p-3 w-full rounded-lg mb-4"
                />

                <input
                    type="text"
                    placeholder="Product Name"
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                    className="border p-3 w-full rounded-lg mb-4"
                />

                <select
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="border p-3 w-full rounded-lg mb-4"
                >

                    <option value="5">⭐⭐⭐⭐⭐ - 5</option>
                    <option value="4">⭐⭐⭐⭐ - 4</option>
                    <option value="3">⭐⭐⭐ - 3</option>
                    <option value="2">⭐⭐ - 2</option>
                    <option value="1">⭐ - 1</option>

                </select>

                <textarea
                    placeholder="Write your review..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="border p-3 w-full rounded-lg mb-4"
                />

                <button
                    onClick={addReview}
                    className="bg-green-800 text-white px-6 py-3 rounded-lg hover:bg-green-700"
                >
                    Submit Review
                </button>

            </div>

            <h2 className="text-2xl font-bold mt-8 mb-5">
                Customer Feedback
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {reviews.map((review) => (

                    <ReviewCard
                        key={review.id}
                        customer={review.customer}
                        product={review.product}
                        rating={review.rating}
                        comment={review.comment}
                    />

                ))}

            </div>

        </div>
    )
}

export default Reviews