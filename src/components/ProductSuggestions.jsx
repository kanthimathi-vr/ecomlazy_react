import React, { useEffect, useState } from 'react';

const ProductSuggestions = () => {
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    // Simulate a network delay
    setTimeout(() => {
      setSuggestions([
        { id: 1, name: 'React Coffee Mug', price: '$15.00' },
        { id: 2, name: 'JavaScript Hoodie', price: '$45.00' },
      ]);
    }, 1000);
  }, []);

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4">You might also like...</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {suggestions.length > 0 ? (
          suggestions.map(item => (
            <div key={item.id} className="p-3 border rounded-lg">
              <p className="font-bold">{item.name}</p>
              <p className="text-gray-600">{item.price}</p>
            </div>
          ))
        ) : (
          <p>No suggestions available.</p>
        )}
      </div>
    </div>
  );
};

export default ProductSuggestions;