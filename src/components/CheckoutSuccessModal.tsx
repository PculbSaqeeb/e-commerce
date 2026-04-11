import { CheckCircle, Home, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CheckoutSuccessModal() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto">
      <div className="absolute inset-0 bg-gray-950/40 backdrop-blur-sm animate-in fade-in duration-500" />
      
      <div className="relative bg-white dark:bg-gray-900 w-full max-w-md rounded-[2.5rem] shadow-2xl p-10 text-center animate-in zoom-in-95 duration-300 transition-all border dark:border-gray-800">
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-green-500/20 rounded-full animate-ping duration-[2000ms]" />
            <div className="relative bg-green-500 text-white w-24 h-24 rounded-full flex items-center justify-center shadow-lg shadow-green-200 dark:shadow-none">
              <CheckCircle size={56} className="animate-in zoom-in-50 duration-500" />
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">
          Order Placed!
        </h2>
        
        <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg font-medium leading-relaxed">
          Your payment was successful and your order is being processed. 
          Thank you for shopping with <span className="text-blue-600 dark:text-blue-400 font-bold">E-Shop</span>.
        </p>

        <div className="space-y-4">
          <div className="flex items-center justify-center gap-2 text-sm font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/30 py-2 px-4 rounded-xl mb-4">
             <ShoppingBag size={16} /> Order ID: #ES-{Math.floor(Math.random() * 900000) + 100000}
          </div>

          <p className="text-gray-400 text-xs italic">
            Redirecting you to the home page in a few seconds...
          </p>

          <Link 
            to="/" 
            className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold transition-all shadow-lg shadow-blue-200 dark:shadow-none"
          >
            <Home size={20} />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
