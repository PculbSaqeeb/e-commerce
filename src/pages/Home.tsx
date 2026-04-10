import React, { useEffect, useState } from 'react';
import { Product } from '../types/product';
import { productService } from '../services/productService';
import { Link } from 'react-router-dom';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await productService.getProducts();
        setProducts(data);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch products:', err);
        setError('Something went wrong while fetching products.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="relative text-white min-h-[400px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/banner-image.png" 
            alt="Banner-image" 
            className="w-full h-full object-cover  opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
              Welcome to E-Shop
            </h1>
            <p className="text-xl opacity-90 mb-8 max-w-lg mx-auto">
              Find the best products at the best prices. Discover our curated collection of high-quality items.
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-all hover:scale-105 shadow-lg">
              Shop Now
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto py-12 px-4">
        <h2 className="text-3xl font-bold mb-8 text-gray-800">Featured Products</h2>
        
        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <p className="text-xl text-gray-600">Loading products...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg text-center my-8 shadow-sm">
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white p-6 rounded-3xl shadow-sm border flex flex-col group hover:shadow-xl transition-all duration-300">
                <Link to={`/product/${product.id}/details`} className="w-full h-64 bg-gray-50 mb-4 rounded-2xl overflow-hidden block">
                  <img 
                    src={product.images[0]} 
                    alt={product.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/assets/fallback-image.png';
                    }}
                  />
                </Link>
                <div className="flex-grow">
                  <Link to={`/product/${product.id}/details`} className="block">
                    <h3 className="text-xl font-bold mb-2 truncate group-hover:text-blue-600 transition-colors">
                      {product.title}
                    </h3>
                  </Link>
                  <p className="text-gray-600 mb-4 line-clamp-2 text-sm leading-relaxed">
                    {product.description}
                  </p>
                </div>
                <div className="flex justify-between items-center mt-4 pt-4 border-t">
                  <span className="text-2xl font-bold text-blue-600">
                    ${product.price}
                  </span>
                  <Link 
                    to={`/product/${product.id}/details`} 
                    className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
