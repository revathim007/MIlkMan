import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import { 
  ShoppingBag, 
  Eye, 
  Truck, 
  CheckCircle, 
  Package, 
  Clock, 
  History,
  MapPin,
  Calendar,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const CustomerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get('orders/');
      setOrders(Array.isArray(response.data) ? response.data : []);
      setLoading(false);
    } catch (error) {
      toast.error('Error fetching orders');
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return <Clock size={16} />;
      case 'packed': return <Package size={16} />;
      case 'out_for_delivery': return <Truck size={16} />;
      case 'delivered': return <CheckCircle size={16} />;
      default: return <Clock size={16} />;
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      pending: 'bg-yellow-50 text-yellow-600 border-yellow-100',
      packed: 'bg-blue-50 text-blue-600 border-blue-100',
      out_for_delivery: 'bg-purple-50 text-purple-600 border-purple-100',
      delivered: 'bg-green-50 text-green-600 border-green-100',
    };
    return `inline-flex items-center gap-2 px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-full border ${colors[status] || 'bg-slate-50 text-slate-400 border-slate-100'}`;
  };

  return (
    <div className="dashboard-layout bg-milk-swirl">
      <Sidebar />
      <div className="main-content">
        <header className="mb-24">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
            <div className="space-y-6 max-w-2xl relative">
              <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-50/30 rounded-full blur-[100px] -z-10 select-none"></div>
              <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] shadow-sm">
                <History size={14} /> Order History & Tracking
              </div>
              <h1 className="text-7xl font-black text-slate-900 tracking-tight leading-[0.9] animate-fadeIn">
                Your <br/>
                <span className="text-blue-600 italic">Deliveries.</span>
              </h1>
              <p className="text-xl text-slate-400 font-medium max-w-lg leading-relaxed">
                Track your farm-fresh deliveries and review your order history in one place.
              </p>
            </div>
          </div>
        </header>

        {loading ? (
          <div className="py-40 text-center">
             <div className="relative inline-block">
               <div className="absolute inset-0 bg-blue-100 rounded-full blur-2xl opacity-50 animate-pulse"></div>
               <Clock className="animate-spin text-blue-500 relative z-10 mx-auto mb-8 opacity-30" size={64} strokeWidth={1.5} />
             </div>
             <p className="text-slate-300 font-black uppercase tracking-[0.4em] text-xs">Synchronizing History...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="glass-card-premium p-40 text-center relative overflow-hidden border-none shadow-premium-lg">
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-50/50 rounded-full blur-[120px]"></div>
            <div className="relative z-10 max-w-lg mx-auto space-y-10">
              <div className="w-32 h-32 bg-blue-50 rounded-[48px] flex items-center justify-center mx-auto mb-12 text-blue-600 shadow-inner">
                <ShoppingBag size={56} strokeWidth={1.5} />
              </div>
              <h2 className="text-5xl font-black text-slate-900 tracking-tight">No Orders Yet</h2>
              <p className="text-slate-400 font-medium text-lg leading-relaxed">
                Your delivery history is currently empty. Start your journey with our farm-fresh dairy range today.
              </p>
              <div className="pt-8">
                <button 
                  onClick={() => navigate('/customer/products')}
                  className="btn-premium px-12 py-5"
                >
                  Start Shopping <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-12">
            {orders.map((order) => (
              <div key={order.id} className="glass-card-premium border-none shadow-premium-lg overflow-hidden group hover:shadow-2xl transition-all duration-700 relative">
                <div className="p-12">
                  <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12">
                    <div className="space-y-6">
                      <div className="flex flex-wrap items-center gap-6">
                        <span className="text-4xl font-black text-slate-900 tracking-tighter">ORDER #{order.id}</span>
                        <div className={getStatusBadge(order.status)}>
                          {getStatusIcon(order.status)}
                          {order.status.replace(/_/g, ' ')}
                        </div>
                      </div>
                      <div className="flex items-center gap-8">
                        <div className="flex items-center gap-3">
                          <Calendar size={16} className="text-slate-300" />
                          <span className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">{new Date(order.created_at).toLocaleDateString()}</span>
                        </div>
                        <div className="w-1.5 h-1.5 bg-slate-100 rounded-full"></div>
                        <div className="flex items-center gap-3">
                          <Clock size={16} className="text-slate-300" />
                          <span className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">{new Date(order.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-12 w-full lg:w-auto justify-between lg:justify-start">
                      <div className="text-right">
                        <div className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] mb-2">Total Amount</div>
                        <div className="text-4xl font-black text-slate-900 tracking-tighter">₹{order.total_amount}</div>
                      </div>
                      <button className="w-20 h-20 bg-white border border-slate-50 text-slate-400 rounded-[28px] flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-500 shadow-sm group/btn">
                        <ChevronRight size={32} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="mt-10 pt-10 border-t border-slate-50 flex items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm">
                      <MapPin size={24} />
                    </div>
                    <div className="flex-1 min-w-0">
                       <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] block mb-1">Delivery Address</span>
                       <span className="text-sm font-bold text-slate-400 truncate block">{order.address}</span>
                    </div>
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/20 rounded-full -translate-y-1/2 translate-x-1/2 -z-10 group-hover:scale-110 transition-transform duration-1000"></div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerOrders;
