import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, updateQuantity, removeToCart } = useCart();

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

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <Link to="/" className="inline-flex items-center text-gray-600 hover:text-blue-600 font-medium transition-colors">
            <ArrowLeft size={20} className="mr-2" />
            Back to Shopping
          </Link>
          <h1 className="text-3xl font-extrabold text-gray-900">Your Shopping Cart</h1>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-sm border p-12 text-center max-w-2xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                <ShoppingCart size={48} />
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-4 text-gray-900">Your Cart is Empty</h2>
            <p className="text-gray-600 mb-8 text-lg">
              Looks like you haven't added anything to your cart yet. Browse our products and find something you like!
            </p>
            <Link 
              to="/" 
              className="inline-block bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all hover:scale-105 shadow-lg shadow-blue-100"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
              {cart.map((item) => (
                <div key={item.id} className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row items-center gap-6 group hover:shadow-sm transition-shadow">
                  <div className="w-full md:w-32 h-32 bg-gray-50 rounded-2xl flex-shrink-0 overflow-hidden">
                    <img 
                      src={item.images[0]} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                    />
                  </div>

                  <div className="flex-grow text-center md:text-left">
                    <h2 className="text-xl font-bold text-gray-900 mb-1">
                      {item.title}
                    </h2>
                    <p className="text-gray-500 text-sm mb-2">{item.category.name}</p>
                    <p className="text-blue-600 text-xl font-extrabold">
                      ${item.price.toLocaleString()}
                    </p>
                  </div>

                  <div className="flex flex-col items-center md:items-end gap-4 w-full md:w-auto">
                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
                      <button
                        onClick={() => handleDecrease(item.id)}
                        disabled={item.quantity <= 1}
                        className="px-4 py-2 text-xl font-bold text-gray-600 hover:bg-gray-50 transition-colors border-r disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        -
                      </button>
                      <span className="px-6 py-2 text-lg font-bold text-gray-800 bg-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleIncrease(item.id)}
                        className="px-4 py-2 text-xl font-bold text-gray-600 hover:bg-gray-50 transition-colors border-l"
                      >
                        +
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                       <p className="text-xl font-bold text-gray-900">
                        ${(item.price * item.quantity).toLocaleString()}
                      </p>
                      <button 
                        onClick={() => removeToCart(item.id)}
                        className="text-red-400 hover:text-red-600 p-2 transition-colors"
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
            <div className="lg:col-span-1">
              <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm h-fit sticky top-24">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-8 pb-4 border-b">
                  Order Summary
                </h2>

                <div className="space-y-6 text-gray-600 font-medium">
                  <div className="flex justify-between items-center">
                    <span>Subtotal ({cart.length} items)</span>
                    <span className="text-gray-900 font-bold">${subtotal.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span>Shipping</span>
                    <span className="text-green-600 font-bold">Free</span>
                  </div>

                  <div className="border-t border-dashed pt-6 flex justify-between items-center text-2xl font-extrabold text-gray-900">
                    <span>Total</span>
                    <span className="text-blue-600">${subtotal.toLocaleString()}</span>
                  </div>
                </div>

                <button className="w-full mt-10 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl text-lg font-bold transition-all shadow-lg shadow-blue-100 hover:translate-y-[-2px] active:translate-y-[0]">
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
