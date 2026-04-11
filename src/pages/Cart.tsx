import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Trash2, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CheckoutSuccessModal from '../components/CheckoutSuccessModal';

export default function Cart() {
  const { cart, updateQuantity, removeToCart, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity, 
    0
  );

  const handleIncrease = (id: number) => {
    updateQuantity(id, 1);
  };

  const handleDecrease = (id: number) => {
    updateQuantity(id, -1);
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    setIsProcessing(true);
  
    // Simulate a payment processing delay
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
      
      // Clear the cart state and localStorage
      clearCart();

      // Redirect home after viewing the success message (4.5s delay)
      setTimeout(() => {
        navigate('/');
      }, 4500);
    }, 1200);
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-8 sm:py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-10">
          <Link to="/" className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">
            <ArrowLeft size={20} className="mr-2" />
            Back to Shopping
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">Your Shopping Cart</h1>
        </div>

        {cart.length === 0 && !showSuccess ? (
          <div className="bg-white dark:bg-gray-900 rounded-[2rem] sm:rounded-[2.5rem] shadow-sm border dark:border-gray-800 p-8 sm:p-12 text-center max-w-2xl mx-auto transition-colors">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center">
                <ShoppingCart size={40} className="sm:size-[48px]" />
              </div>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-gray-900 dark:text-white">Your Cart is Empty</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8 text-base sm:text-lg">
              Looks like you haven't added anything to your cart yet. Browse our products and find something you like!
            </p>
            <Link 
              to="/" 
              className="inline-block bg-blue-600 text-white px-8 sm:px-10 py-3.5 sm:py-4 rounded-2xl font-bold text-base sm:text-lg hover:bg-blue-700 dark:hover:bg-blue-500 transition-all hover:scale-105 shadow-lg shadow-blue-100 dark:shadow-none"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            {!showSuccess && (
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 lg:gap-10">
                <div className="xl:col-span-2 space-y-4 sm:space-y-6">
                  {cart.map((item) => (
                    <div key={item.id} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[1.5rem] sm:rounded-3xl p-4 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center gap-4 sm:gap-6 group hover:shadow-md transition-all">
                      <div className="w-full sm:w-32 h-40 sm:h-32 bg-gray-50 dark:bg-gray-800 rounded-2xl flex-shrink-0 overflow-hidden">
                        <img 
                          src={item.images[0]} 
                          alt={item.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform dark:opacity-90" 
                        />
                      </div>

                      <div className="flex-grow text-center sm:text-left w-full">
                        <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
                          {item.title}
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mb-2">{item.category.name}</p>
                        <p className="text-blue-600 dark:text-blue-400 text-xl font-extrabold">
                          ${item.price.toLocaleString()}
                        </p>
                      </div>

                      <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 w-full sm:w-auto mt-2 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 dark:border-gray-800">
                        <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-white dark:bg-gray-800 shadow-sm transition-colors scale-90 sm:scale-100 origin-left sm:origin-right">
                          <button
                            onClick={() => handleDecrease(item.id)}
                            disabled={item.quantity <= 1}
                            className="px-3 sm:px-4 py-1.5 sm:py-2 text-xl font-bold text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-r dark:border-gray-700 disabled:opacity-30 disabled:cursor-not-allowed"
                          >
                            -
                          </button>
                          <span className="px-4 sm:px-6 py-1.5 sm:py-2 text-base sm:text-lg font-bold text-gray-800 dark:text-gray-200 bg-white dark:bg-gray-800 min-w-[50px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleIncrease(item.id)}
                            className="px-3 sm:px-4 py-1.5 sm:py-2 text-xl font-bold text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-l dark:border-gray-700"
                          >
                            +
                          </button>
                        </div>

                        <div className="flex items-center gap-4">
                           <p className="text-xl font-bold text-gray-900 dark:text-white">
                            ${(item.price * item.quantity).toLocaleString()}
                          </p>
                          <button 
                            onClick={() => removeToCart(item.id)}
                            className="text-red-400 hover:text-red-600 p-2 transition-colors hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                            title="Remove Item"
                          >
                            <Trash2 size={20} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Summary Sidebar */} 
                <div className="xl:col-span-1">
                  <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 sm:p-8 shadow-sm h-fit xl:sticky xl:top-24 transition-colors">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white mb-6 sm:mb-8 pb-4 border-b dark:border-gray-800">
                      Order Summary
                    </h2>

                    <div className="space-y-4 sm:space-y-6 text-gray-600 dark:text-gray-400 font-medium text-sm sm:text-base">
                      <div className="flex justify-between items-center">
                        <span>Subtotal ({cart.length} items)</span>
                        <span className="text-gray-900 dark:text-white font-bold">${subtotal.toLocaleString()}</span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span>Shipping</span>
                        <span className="text-green-600 dark:text-green-400 font-bold">Free</span>
                      </div>

                      <div className="border-t dark:border-gray-800 border-dashed pt-6 flex justify-between items-center text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white">
                        <span>Total</span>
                        <span className="text-blue-600 dark:text-blue-400">${subtotal.toLocaleString()}</span>
                      </div>
                    </div>

                    <button 
                      onClick={handleCheckout}
                      disabled={isProcessing}
                      className="w-full mt-8 sm:mt-10 bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 text-white py-4 sm:py-5 rounded-2xl text-lg font-bold transition-all shadow-lg shadow-blue-100 dark:shadow-none hover:translate-y-[-2px] active:translate-y-[0] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="animate-spin" size={24} />
                          Processing...
                        </>
                      ) : (
                        'Proceed to Checkout'
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
            {showSuccess && <CheckoutSuccessModal />}
          </>
        )}
      </div>
    </div>
  );
}
