import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import CartContext from '../context/CartContext';
import { Trash2, ShoppingCart, Plus, Minus, CreditCard, ArrowRight, Package } from 'lucide-react';

const CustomerCart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="main-content">
        <header className="mb-10">
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Your Shopping Cart</h1>
            <p className="text-gray-500 font-medium">Review items before placing your order</p>
          </div>
        </header>

        {cart.length === 0 ? (
          <div className="bg-white p-20 rounded-[40px] text-center border border-gray-100 shadow-sm relative overflow-hidden">
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-50"></div>
            <div className="relative z-10 max-w-lg mx-auto">
              <div className="w-24 h-24 bg-blue-50 rounded-[32px] flex items-center justify-center mx-auto mb-8 text-blue-600">
                <ShoppingCart size={40} />
              </div>
              <h2 className="text-3xl font-black text-gray-900 mb-4 tracking-tight">Your cart is empty</h2>
              <p className="text-gray-500 mb-10 font-medium leading-relaxed">
                Looks like you haven't added anything to your cart yet. Browse our marketplace for fresh dairy products.
              </p>
              <button 
                className="btn btn-primary px-10 py-4 text-lg"
                onClick={() => navigate('/customer/products')}
              >
                Start Shopping
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <div className="table-container">
                <table className="min-w-full">
                  <thead>
                    <tr>
                      <th className="px-6 py-4">Product</th>
                      <th className="px-6 py-4 text-center">Quantity</th>
                      <th className="px-6 py-4 text-right">Price</th>
                      <th className="px-6 py-4 text-right">Subtotal</th>
                      <th className="px-6 py-4"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {cart.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50/50 transition-all group">
                        <td className="px-6 py-6 whitespace-nowrap">
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center overflow-hidden border border-gray-100 group-hover:scale-105 transition-transform">
                              {item.image_url ? (
                                <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                              ) : (
                                <Package size={24} className="text-gray-300" />
                              )}
                            </div>
                            <div>
                              <div className="font-bold text-gray-900 text-sm">{item.name}</div>
                              <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{item.category_name}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-6 whitespace-nowrap text-center">
                          <div className="flex items-center justify-center gap-3">
                            <button 
                              className="w-8 h-8 flex items-center justify-center bg-gray-100 text-gray-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all active:scale-95"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-8 text-sm font-black text-gray-900">{item.quantity}</span>
                            <button 
                              className="w-8 h-8 flex items-center justify-center bg-gray-100 text-gray-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all active:scale-95"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-6 whitespace-nowrap text-right font-bold text-gray-500 text-sm">₹{item.price}</td>
                        <td className="px-6 py-6 whitespace-nowrap text-right text-lg font-black text-gray-900">₹{(item.price * item.quantity).toFixed(0)}</td>
                        <td className="px-6 py-6 whitespace-nowrap text-right">
                          <button 
                            className="w-10 h-10 flex items-center justify-center text-gray-300 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm sticky top-32">
                <h2 className="text-xl font-black text-gray-900 mb-8 tracking-tight">Order Summary</h2>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-bold text-gray-400 uppercase tracking-widest text-[10px]">Subtotal</span>
                    <span className="font-black text-gray-900">₹{cartTotal.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-bold text-gray-400 uppercase tracking-widest text-[10px]">Delivery</span>
                    <span className="font-bold text-green-600 uppercase tracking-widest text-[10px] bg-green-50 px-2 py-1 rounded-md">Free</span>
                  </div>
                  <div className="pt-6 border-t border-gray-100 flex justify-between items-end">
                    <span className="font-black text-gray-900">Total</span>
                    <div className="text-right">
                      <span className="text-3xl font-black text-blue-600">₹{cartTotal.toFixed(0)}</span>
                      <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Including GST</p>
                    </div>
                  </div>
                </div>
                <button 
                  className="w-full btn btn-primary py-4 rounded-2xl flex items-center justify-center gap-3 shadow-lg group"
                  onClick={() => navigate('/customer/checkout')}
                >
                  <CreditCard size={20} /> 
                  <span>Checkout</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  <Package size={14} /> 100% Safe & Secure Delivery
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerCart;
