import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import CartContext from '../context/CartContext';
import AuthContext from '../context/AuthContext';
import api from '../api/axios';
import { CreditCard, Truck, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';

const CustomerCheckout = () => {
  const { cart, cartTotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!address) {
      toast.error('Please enter your delivery address');
      return;
    }
    setLoading(true);
    try {
      const orderResponse = await api.post('orders/', {
        total_amount: cartTotal,
        address: address,
        status: 'pending',
        items: cart.map(item => ({ id: item.id, quantity: item.quantity }))
      });
      
      toast.success('Order placed successfully!');
      clearCart();
      navigate('/customer/orders');
    } catch (error) {
      toast.error('Error placing order');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    navigate('/customer/products');
    return null;
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="main-content">
        <header className="mb-14">
          <div className="glass-panel p-10 border-white/[0.05] shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="relative z-10 space-y-2">
              <h1 className="text-4xl font-extrabold text-white tracking-tighter font-['Space_Grotesk'] uppercase">Final Authorization</h1>
              <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.4em]">Node Deployment Protocol • Secure Channel Enabled</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-10">
            <div className="glass-panel p-10 border-white/[0.05] shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden group">
               <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
              <h2 className="text-xl font-black text-white mb-10 flex items-center gap-4 font-['Space_Grotesk'] uppercase tracking-tight">
                <Truck size={24} strokeWidth={2.5} className="text-blue-500" /> Delivery Coordinates
              </h2>
              <form onSubmit={handlePlaceOrder} className="space-y-8">
                <div className="form-group space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Deployment Location</label>
                  <textarea 
                    className="w-full bg-slate-900/50 border border-white/5 rounded-2xl p-6 text-white focus:border-blue-500/50 outline-none transition-all h-40 resize-none font-medium text-sm leading-relaxed"
                    placeholder="Provide full sector coordinates for physical delivery..."
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </div>
                <div className="bg-blue-600/5 p-6 rounded-2xl border border-blue-500/10 text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                  <p>Standard delivery cycle: 05:00 - 08:00 Standard Time (Daily)</p>
                </div>
                <button 
                  type="submit" 
                  className="w-full btn btn-primary py-6 rounded-2xl flex items-center justify-center gap-4 shadow-blue-500/20 group"
                  disabled={loading}
                >
                  <CreditCard size={20} strokeWidth={2.5} className="group-hover:-translate-y-1 transition-transform" /> 
                  <span className="text-sm font-black uppercase tracking-widest">{loading ? 'Engaging...' : 'Authorize Node Deployment'}</span>
                </button>
              </form>
            </div>
          </div>

          <div className="glass-panel p-10 border-white/[0.05] shadow-[0_20px_50px_rgba(0,0,0,0.3)] h-fit relative">
            <h2 className="text-xl font-black text-white mb-8 flex items-center gap-4 font-['Space_Grotesk'] uppercase tracking-tight">
              <ShoppingBag size={24} strokeWidth={2.5} className="text-blue-500" /> Payload Review
            </h2>
            <div className="space-y-6 mb-10">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center bg-white/[0.02] p-5 rounded-2xl border border-white/5 group hover:bg-white/5 transition-colors">
                  <div className="flex-1 space-y-1">
                    <div className="text-xs font-black text-white uppercase tracking-tight font-['Space_Grotesk']">{item.name}</div>
                    <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Load: {item.quantity} Units</div>
                  </div>
                  <span className="text-sm font-black text-white font-['Space_Grotesk']">₹{(item.price * item.quantity).toFixed(0)}</span>
                </div>
              ))}
              <div className="pt-10 mt-10 border-t border-white/5 flex justify-between items-end">
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block">Total credit Load</span>
                   <span className="text-[10px] font-black text-green-500 uppercase tracking-[0.3em]">Transit: Guaranteed Zero</span>
                </div>
                <span className="text-4xl font-black text-white font-['Space_Grotesk'] tracking-tighter">₹{cartTotal.toFixed(0)}</span>
              </div>
            </div>
            <p className="text-center text-[9px] font-black text-slate-700 uppercase tracking-[0.4em]">End-to-End Encryption: Active & Verified</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerCheckout;
