import React, { useEffect, useState } from 'react';
import { getProducts } from '../api';

export default function ProductCatalog({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState('');

  const fetchProducts = async (query = '') => {
    try {
      const res = await getProducts({ q: query });
      setProducts(res.data);
    } catch (err) {
      console.error('Error fetching products:', err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      {/* Search Bar */}
      <div className="flex mb-6">
        <input
          type="text"
          className="flex-grow px-4 py-2 rounded-l-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:outline-none"
          placeholder="Search products..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button
          onClick={() => fetchProducts(q)}
          className="px-5 py-2 bg-purple-600 text-white rounded-r-lg hover:bg-purple-700 transition"
        >
          Search
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p._id}
            className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition card-hover"
          >
            <h3 className="text-lg font-semibold text-gray-800">{p.name}</h3>
            <p className="text-sm text-gray-500 mt-1">{p.description}</p>
            <div className="mt-4 flex justify-between items-center">
              <span className="text-purple-700 font-bold">₹{p.price}</span>
              <button
                onClick={() => onAddToCart(p, 1)}
                className="px-4 py-1.5 text-sm bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}

        {/* If no products */}
        {products.length === 0 && (
          <div className="col-span-full text-center text-gray-500 py-10">
            No products found.
          </div>
        )}
      </div>
    </div>
  );
}
