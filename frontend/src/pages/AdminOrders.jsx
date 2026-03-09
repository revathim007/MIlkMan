import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import { 
  Eye, 
  Edit2, 
  ShoppingBag, 
  Truck, 
  CheckCircle, 
  Package, 
  Clock,
  ArrowRight,
  History,
  Calendar,
  Search,
  ChevronRight
} from 'lucide-react';
import toast from 'react-hot-toast';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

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

  const updateStatus = async (id, newStatus) => {
    try {
      await api.patch(`orders/${id}/`, { status: newStatus });
      toast.success('Status updated');
      fetchOrders();
    } catch (error) {
      toast.error('Error updating status');
    }
  };

  const getStatusBadgeClass = (status) => {
    const colors = {
      pending: 'text-yellow-600 bg-yellow-50 border-yellow-100',
      packed: 'text-blue-600 bg-blue-50 border-blue-100',
      out_for_delivery: 'text-purple-600 bg-purple-50 border-purple-100',
      delivered: 'text-green-600 bg-green-50 border-green-100',
    };
    return `text-[9px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-full border bg-white focus:ring-4 focus:ring-blue-50 outline-none transition-all cursor-pointer shadow-sm appearance-none ${colors[status] || 'text-slate-400 border-slate-100'}`;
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
                <History size={14} /> Global Transaction Stream
              </div>
              <h1 className="text-7xl font-black text-slate-900 tracking-tight leading-[0.9] animate-fadeIn">
                Delivery <br/>
                <span className="text-blue-600 italic">Logs.</span>
              </h1>
              <p className="text-xl text-slate-400 font-medium max-w-lg leading-relaxed">
                Monitor real-time orders, manage fulfillment cycles, and track logistics performance.
              </p>
            </div>
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-hover:text-blue-500 transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Search orders..." 
                className="pl-16 pr-8 py-5 bg-white/80 backdrop-blur-xl border border-white rounded-[28px] text-sm font-bold focus:ring-8 focus:ring-blue-50 outline-none w-full md:w-96 transition-all shadow-premium-lg"
              />
            </div>
          </div>
        </header>

        <div className="glass-card-premium border-none shadow-premium-lg overflow-hidden">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-slate-50 bg-slate-50/30">
                <th className="px-10 py-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Order ID</th>
                <th className="px-10 py-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Customer</th>
                <th className="px-10 py-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Revenue</th>
                <th className="px-10 py-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Fulfillment Protocol</th>
                <th className="px-10 py-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Timeline</th>
                <th className="px-10 py-8 text-right text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan="6" className="px-10 py-40 text-center">
                  <div className="animate-pulse space-y-6">
                    <div className="w-16 h-16 bg-blue-50 rounded-[24px] mx-auto"></div>
                    <p className="text-slate-300 font-black uppercase tracking-[0.4em] text-[10px]">Syncing Real-time Stream...</p>
                  </div>
                </td></tr>
              ) : orders.length === 0 ? (
                <tr><td colSpan="6" className="px-10 py-40 text-center">
                  <ShoppingBag size={64} className="text-slate-100 mx-auto mb-6" />
                  <p className="text-slate-400 font-black uppercase tracking-[0.3em] text-xs">No orders detected in current cycle.</p>
                </td></tr>
              ) : orders.map((order) => (
                <tr key={order.id} className="hover:bg-blue-50/20 transition-all group">
                  <td className="px-10 py-10 whitespace-nowrap font-black text-blue-600 text-sm tracking-widest">#{order.id}</td>
                  <td className="px-10 py-10 whitespace-nowrap">
                    <div className="font-black text-slate-900 text-lg tracking-tight mb-1">{order.customer_name}</div>
                    <div className="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">Verified Consumer</div>
                  </td>
                  <td className="px-10 py-10 whitespace-nowrap font-black text-slate-900 text-2xl tracking-tighter">₹{order.total_amount}</td>
                  <td className="px-10 py-10 whitespace-nowrap relative">
                    <select 
                      className={getStatusBadgeClass(order.status)}
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value)}
                    >
                      <option value="pending">Pending</option>
                      <option value="packed">Packed</option>
                      <option value="out_for_delivery">Out for Delivery</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </td>
                  <td className="px-10 py-10 whitespace-nowrap">
                    <div className="flex items-center gap-3 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em]">
                      <Calendar size={14} className="text-blue-400" />
                      {new Date(order.created_at).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-10 py-10 whitespace-nowrap text-right">
                    <button className="w-14 h-14 bg-white border border-slate-50 text-slate-300 rounded-2xl flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-500 shadow-sm group-hover:scale-110 mx-auto ml-auto">
                      <ChevronRight size={24} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;
