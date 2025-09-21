import React, { useEffect, useState } from 'react';

const ProductDetails = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    // Simulate a network delay
    setTimeout(() => {
      setData({
        name: 'React Pro T-Shirt',
        price: '$29.99',
        description: 'A comfortable and stylish t-shirt for React developers.',
        imageUrl: 'https://via.placeholder.com/400',
      });
    }, 1500);
  }, []);

  if (!data) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex flex-col md:flex-row items-center md:items-start p-4 bg-white rounded-lg shadow-md">
      <img src={data.imageUrl} alt={data.name} className="w-full md:w-1/2 rounded-lg" />
      <div className="md:ml-6 mt-4 md:mt-0">
        <h2 className="text-2xl font-semibold mb-2">{data.name}</h2>
        <p className="text-xl font-bold text-gray-800 mb-4">{data.price}</p>
        <p className="text-gray-600">{data.description}</p>
      </div>
    </div>
  );
};

export default ProductDetails;