import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Product } from '../types/product';
import { productService } from '../services/productService';
import { ArrowLeft, ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  // Get the product ID from the URL params
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        // Use the service to fetch product by ID
        const data = await productService.getProductById(Number(id));
        setProduct(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching product details:', err);
        setError('Could not find the product you are looking for.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-xl text-gray-600">Loading product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4 text-center">
        <div className="bg-white p-8 rounded-xl shadow-sm border max-w-md">
          <h2 className="text-2xl font-bold text-red-600 mb-4 font-sans">Oops!</h2>
          <p className="text-gray-600 mb-6">{error || 'Product not found'}</p>
          <Link to="/" className="inline-flex items-center text-blue-600 hover:underline">
            <ArrowLeft className="mr-2" size={20} />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Link to="/" className="inline-flex items-center text-gray-600 mb-8 hover:text-blue-600 transition-colors">
          <ArrowLeft className="mr-2" size={20} />
          Back to Products
        </Link>

        <div className="bg-white rounded-3xl shadow-sm border overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            <div className="bg-gray-100 flex items-center justify-center p-8">
              <img 
                src={product.images[0]} 
                alt={product.title} 
                className="w-full max-w-md h-auto object-contain rounded-2xl mix-blend-multiply transition-transform hover:scale-105 duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/fallback-image.png';
                }}
              />
            </div>

            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="mb-6">
                <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-4">
                  {product.category.name}
                </span>
                <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
                  {product.title}
                </h1>

                <p className="text-3xl font-bold text-blue-600 mb-6 font-sans">
                  ${product.price.toLocaleString()}
                </p>
                
                <div className="border-t border-b py-6 mb-8">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Description</h3>
                  <p className="text-gray-600 leading-relaxed text-base">
                    {product.description}
                  </p>
                </div>

                <button 
                  onClick={() => {
                    if (product) {
                      addToCart(product);
                      navigate('/cart');
                    }
                  }}
                  className="w-full bg-blue-600 text-white py-4 px-8 rounded-2xl font-bold text-lg hover:bg-blue-700 active:scale-[0.98] transition-all flex items-center justify-center space-x-3 shadow-lg shadow-blue-200"
                >
                  <ShoppingCart size={24} />
                  <span>Add to My Cart</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
