import React from 'react';

const ProductCard = ({ product }) => {
  return (
    // 'shadow-md' and 'rounded-lg' create the UI design look
    <div className="bg-white border p-4 rounded-lg shadow-md flex flex-col items-center">
      {/* SEO: Image filename and alt text are required */}
      <img 
        src={product.image} 
        alt={product.alt} 
        className="h-40 w-full object-contain mb-4" 
      />
      {/* SEO: Use H2 for product titles */}
      <h2 className="text-lg font-bold text-gray-800">{product.name}</h2>
      <p className="text-blue-600 font-semibold mt-2">${product.price}</p>
      <button className="mt-4 bg-black text-white px-6 py-2 rounded hover:bg-gray-800 w-full transition">
        View Product
      </button>
    </div>
  );
};

export default ProductCard;