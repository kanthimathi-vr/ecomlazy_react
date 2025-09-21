import React, { useEffect, useState } from 'react';

const ProductReviews = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    // Simulate a network delay
    setTimeout(() => {
      setReviews([
        { id: 1, author: 'Alice', rating: 5, comment: 'Great quality and fast shipping!' },
        { id: 2, author: 'Bob', rating: 4, comment: 'Comfortable fit, exactly as described.' },
      ]);
    }, 2000);
  }, []);

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4">Customer Reviews</h3>
      {reviews.length > 0 ? (
        reviews.map(review => (
          <div key={review.id} className="border-b pb-2 mb-2 last:border-b-0">
            <p className="font-bold">{review.author}</p>
            <p className="text-yellow-500">{'⭐'.repeat(review.rating)}</p>
            <p className="text-gray-600 italic">"{review.comment}"</p>
          </div>
        ))
      ) : (
        <p>No reviews yet.</p>
      )}
    </div>
  );
};

export default ProductReviews;