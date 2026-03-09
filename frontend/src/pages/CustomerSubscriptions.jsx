import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import { 
  RefreshCw, 
  Power, 
  Pause, 
  XCircle, 
  Calendar, 
  Package,
  Activity,
  Plus,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const CustomerSubscriptions = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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
                <RefreshCw size={14} /> Recurring Delivery Management
              </div>
              <h1 className="text-7xl font-black text-slate-900 tracking-tight leading-[0.9] animate-fadeIn">
                My <br/>
                <span className="text-blue-600 italic">Plans.</span>
              </h1>
              <p className="text-xl text-slate-400 font-medium max-w-lg leading-relaxed">
                Control your recurring orders, adjust delivery frequencies, or pause your service anytime.
              </p>
            </div>
          </div>
        </header>

        {loading ? (
          <div className="py-40 text-center">
             <div className="relative inline-block">
               <div className="absolute inset-0 bg-blue-100 rounded-full blur-2xl opacity-50 animate-pulse"></div>
               <RefreshCw className="animate-spin text-blue-500 relative z-10 mx-auto mb-8 opacity-30" size={64} strokeWidth={1.5} />
             </div>
             <p className="text-slate-300 font-black uppercase tracking-[0.4em] text-xs">Synchronizing Subscriptions...</p>
          </div>
        ) : subscriptions.length === 0 ? (
          <div className="glass-card-premium p-40 text-center relative overflow-hidden border-none shadow-premium-lg">
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-50/50 rounded-full blur-[120px]"></div>
            <div className="relative z-10 max-w-lg mx-auto space-y-10">
              <div className="w-32 h-32 bg-blue-50 rounded-[48px] flex items-center justify-center mx-auto mb-12 text-blue-600 shadow-inner">
                <RefreshCw size={56} strokeWidth={1.5} />
              </div>
              <h2 className="text-5xl font-black text-slate-900 tracking-tight">No Active Plans</h2>
              <p className="text-slate-400 font-medium text-lg leading-relaxed">
                You don't have any active recurring subscriptions. Set up a daily or weekly plan for seamless farm-fresh deliveries.
              </p>
              <div className="pt-8">
                <button 
                  onClick={() => navigate('/customer/products')}
                  className="btn-premium px-12 py-5"
                >
                  Create New Plan <Plus size={20} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-12">
            {subscriptions.map((sub) => (
              <div key={sub.id} className="glass-card-premium border-none shadow-premium-lg flex flex-col group hover:shadow-2xl transition-all duration-700 relative overflow-hidden">
                <div className="p-10 space-y-10 relative z-10">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-[28px] flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                        <Package size={32} strokeWidth={2} />
                      </div>
                      <div className="space-y-3">
                        <h3 className="text-2xl font-black text-slate-900 leading-tight tracking-tight uppercase">{sub.product_name}</h3>
                        <div className={getStatusBadge(sub.status)}>
                          {sub.status === 'active' ? <CheckCircle2 size={12} /> : <Pause size={12} />}
                          {sub.status}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50/50 p-8 rounded-[32px] border border-slate-50 space-y-6 relative overflow-hidden">
                    <div className="flex justify-between items-center relative z-10">
                      <span className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]"><RefreshCw size={14} className="text-blue-500" /> Frequency</span>
                      <span className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em] bg-white px-4 py-1.5 rounded-full border border-slate-100 shadow-sm">{sub.frequency}</span>
                    </div>
                    <div className="flex justify-between items-center relative z-10">
                      <span className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]"><Calendar size={14} className="text-blue-500" /> Start Date</span>
                      <span className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em]">{new Date(sub.start_date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between items-center relative z-10">
                      <span className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]"><Activity size={14} className="text-blue-500" /> Quantity</span>
                      <span className="text-xl font-black text-slate-900 tracking-tighter">{sub.quantity} Units</span>
                    </div>
                  </div>

                  <div className="flex gap-4 mt-auto pt-8 border-t border-slate-50">
                    {sub.status === 'paused' || sub.status === 'cancelled' ? (
                      <button 
                        className="flex-1 btn-premium py-5 text-[10px] font-black uppercase tracking-[0.2em] justify-center"
                        onClick={() => updateStatus(sub.id, 'active')}
                      >
                        <Power size={18} /> Reactivate
                      </button>
                    ) : (
                      <button 
                        className="flex-1 bg-white border border-slate-100 text-slate-400 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-100 py-5 rounded-2xl flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all"
                        onClick={() => updateStatus(sub.id, 'paused')}
                      >
                        <Pause size={18} /> Pause Service
                      </button>
                    )}
                    <button 
                      className="w-16 h-16 bg-white border border-slate-100 text-slate-300 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-100 rounded-2xl flex items-center justify-center transition-all group/cancel"
                      onClick={() => updateStatus(sub.id, 'cancelled')}
                      title="Cancel Subscription"
                    >
                      <XCircle size={24} className="group-hover/cancel:rotate-90 transition-transform" />
                    </button>
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/10 rounded-full -translate-y-1/2 translate-x-1/2 -z-10 group-hover:scale-110 transition-transform duration-1000"></div>
              </div>
            ))}
          </div>
        )}
        
        {subscriptions.length > 0 && (
          <div className="mt-24 p-12 glass-card-premium border-none shadow-premium-lg flex flex-col md:flex-row items-center justify-between gap-12 bg-blue-600">
            <div className="space-y-3">
              <h3 className="text-3xl font-black text-white tracking-tight">Need more items?</h3>
              <p className="text-blue-100 font-medium opacity-80">Add more fresh products to your daily delivery cycle.</p>
            </div>
            <button 
              onClick={() => navigate('/customer/products')}
              className="bg-white text-blue-600 px-10 py-5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-blue-50 transition-all flex items-center gap-3 shadow-xl"
            >
              Browse Products <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerSubscriptions;
