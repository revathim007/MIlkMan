import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import { 
  Power, 
  Pause, 
  XCircle, 
  RefreshCw, 
  Package, 
  User, 
  Calendar, 
  Activity,
  Search,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import toast from 'react-hot-toast';

const AdminSubscriptions = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const fetchSubscriptions = async () => {
    try {
      const response = await api.get('subscriptions/');
      setSubscriptions(Array.isArray(response.data) ? response.data : []);
      setLoading(false);
    } catch (error) {
      toast.error('Error fetching subscriptions');
      setLoading(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await api.patch(`subscriptions/${id}/`, { status: newStatus });
      toast.success(`Subscription ${newStatus}`);
      fetchSubscriptions();
    } catch (error) {
      toast.error('Error updating status');
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      active: 'bg-green-50 text-green-600 border-green-100',
      paused: 'bg-yellow-50 text-yellow-600 border-yellow-100',
      cancelled: 'bg-rose-50 text-rose-600 border-rose-100',
    };
    return `inline-flex items-center gap-2 px-4 py-2 text-[9px] font-black uppercase tracking-widest rounded-full border ${colors[status] || 'bg-slate-50 text-slate-400 border-slate-100'}`;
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
                <RefreshCw size={14} /> Recurring Revenue Registry
              </div>
              <h1 className="text-7xl font-black text-slate-900 tracking-tight leading-[0.9] animate-fadeIn">
                Supply <br/>
                <span className="text-blue-600 italic">Cycles.</span>
              </h1>
              <p className="text-xl text-slate-400 font-medium max-w-lg leading-relaxed">
                Manage active delivery loops, analyze subscription churn, and override fulfillment protocols.
              </p>
            </div>
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-hover:text-blue-500 transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Search cycles..." 
                className="pl-16 pr-8 py-5 bg-white/80 backdrop-blur-xl border border-white rounded-[28px] text-sm font-bold focus:ring-8 focus:ring-blue-50 outline-none w-full md:w-96 transition-all shadow-premium-lg"
              />
            </div>
          </div>
        </header>

        <div className="glass-card-premium border-none shadow-premium-lg overflow-hidden">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-slate-50 bg-slate-50/30">
                <th className="px-10 py-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Subscriber</th>
                <th className="px-10 py-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Product Variant</th>
                <th className="px-10 py-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Daily Vol.</th>
                <th className="px-10 py-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Frequency</th>
                <th className="px-10 py-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Status</th>
                <th className="px-10 py-8 text-right text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Override</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan="6" className="px-10 py-40 text-center">
                  <div className="animate-pulse space-y-6">
                    <div className="w-16 h-16 bg-blue-50 rounded-[24px] mx-auto"></div>
                    <p className="text-slate-300 font-black uppercase tracking-[0.4em] text-[10px]">Accessing Loop Streams...</p>
                  </div>
                </td></tr>
              ) : subscriptions.length === 0 ? (
                <tr><td colSpan="6" className="px-10 py-40 text-center">
                  <RefreshCw size={64} className="text-slate-100 mx-auto mb-6" />
                  <p className="text-slate-400 font-black uppercase tracking-[0.3em] text-xs">Zero recurring protocols identified.</p>
                </td></tr>
              ) : subscriptions.map((sub) => (
                <tr key={sub.id} className="hover:bg-blue-50/20 transition-all group">
                  <td className="px-10 py-10 whitespace-nowrap">
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center font-black text-sm shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                        {sub.customer_name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-black text-slate-900 text-lg tracking-tight mb-1">{sub.customer_name}</div>
                        <div className="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">UID: #{sub.id * 12}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-10 whitespace-nowrap">
                    <div className="flex items-center gap-4">
                      <Package size={16} className="text-blue-500" />
                      <span className="font-black text-slate-900 text-sm uppercase tracking-widest">{sub.product_name}</span>
                    </div>
                  </td>
                  <td className="px-10 py-10 whitespace-nowrap text-center">
                    <div className="inline-flex flex-col items-center">
                      <span className="text-2xl font-black text-slate-900 tracking-tighter">{sub.quantity}</span>
                      <span className="text-[9px] text-slate-300 font-black uppercase tracking-widest">Units</span>
                    </div>
                  </td>
                  <td className="px-10 py-10 whitespace-nowrap">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] bg-slate-50 px-4 py-2 rounded-full border border-slate-100">{sub.frequency}</span>
                  </td>
                  <td className="px-10 py-10 whitespace-nowrap">
                    <div className={getStatusBadge(sub.status)}>
                      <div className={`w-1.5 h-1.5 rounded-full ${sub.status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-slate-300'}`}></div>
                      {sub.status}
                    </div>
                  </td>
                  <td className="px-10 py-10 whitespace-nowrap">
                    <div className="flex justify-end gap-3">
                      {sub.status === 'paused' || sub.status === 'cancelled' ? (
                        <button 
                          className="w-12 h-12 flex items-center justify-center text-slate-300 hover:text-green-600 hover:bg-green-50 rounded-2xl transition-all border border-transparent hover:border-green-100" 
                          onClick={() => updateStatus(sub.id, 'active')}
                          title="Override: Activate"
                        >
                          <Power size={20} />
                        </button>
                      ) : (
                        <button 
                          className="w-12 h-12 flex items-center justify-center text-slate-300 hover:text-yellow-600 hover:bg-yellow-50 rounded-2xl transition-all border border-transparent hover:border-yellow-100" 
                          onClick={() => updateStatus(sub.id, 'paused')}
                          title="Override: Suspend"
                        >
                          <Pause size={20} />
                        </button>
                      )}
                      <button 
                        className="w-12 h-12 flex items-center justify-center text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-all border border-transparent hover:border-rose-100" 
                        onClick={() => updateStatus(sub.id, 'cancelled')}
                        title="Override: Abort"
                      >
                        <XCircle size={20} />
                      </button>
                    </div>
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

export default AdminSubscriptions;
