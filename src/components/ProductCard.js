import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="h-48 bg-gray-200 flex items-center justify-center">
        <span className="text-gray-500">Product Image</span>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-2">{product.category}</p>
        <p className="text-green-600 font-bold mb-2">₹{product.price}</p>
        <p className="text-sm text-gray-500 mb-3">{product.description}</p>
        <div className="flex justify-between items-center">
          <span className={`text-xs px-2 py-1 rounded ${product.prescriptionRequired ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
            {product.prescriptionRequired ? 'Prescription Required' : 'OTC'}
          </span>
          <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;