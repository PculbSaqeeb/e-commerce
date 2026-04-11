import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Product } from '../types/product';
import { productService } from '../services/productService';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { DetailSkeleton } from '../components/SkeletonLoaders';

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
    return <DetailSkeleton />;
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 p-4 text-center transition-colors">
        <div className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-sm border dark:border-gray-800 max-w-md">
          <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4 font-sans">Oops!</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">{error || 'Product not found'}</p>
          <Link to="/" className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline">
            <ArrowLeft className="mr-2" size={20} />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <Link to="/" className="inline-flex items-center text-gray-600 dark:text-gray-400 mb-6 sm:mb-8 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
          <ArrowLeft className="mr-2" size={20} />
          Back to Products
        </Link>

        <div className="bg-white dark:bg-gray-900 rounded-[2rem] sm:rounded-[3rem] shadow-sm border dark:border-gray-800 overflow-hidden transition-colors">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div className="bg-gray-100 dark:bg-gray-800 flex items-center justify-center p-6 sm:p-10 lg:p-16">
              <img 
                src={product.images[0]} 
                alt={product.title} 
                className="w-full max-w-sm sm:max-w-md lg:max-w-full h-auto object-contain rounded-2xl mix-blend-multiply dark:mix-blend-normal dark:opacity-90 transition-transform hover:scale-105 duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/fallback-image.png';
                }}
              />
            </div>

            <div className="p-6 sm:p-10 lg:p-16 flex flex-col justify-center text-center lg:text-left">
              <div className="max-w-xl sm:mx-auto lg:mx-0">
                <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest mb-4 sm:mb-6">
                  {product.category.name}
                </span>
                <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight">
                  {product.title}
                </h1>

                <p className="text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400 mb-6 sm:mb-8 font-sans">
                  ${product.price.toLocaleString()}
                </p>
                
                <div className="border-t border-b dark:border-gray-800 py-6 sm:py-8 mb-8 sm:mb-10 text-left">
                  <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-3">Description</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm sm:text-base">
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
                  className="w-full bg-blue-600 text-white py-4 sm:py-5 px-8 rounded-2xl font-bold text-lg hover:bg-blue-700 dark:hover:bg-blue-500 active:scale-[0.98] transition-all flex items-center justify-center space-x-3 shadow-lg shadow-blue-200 dark:shadow-none"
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
