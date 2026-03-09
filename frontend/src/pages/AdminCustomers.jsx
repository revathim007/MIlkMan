import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import { 
  Trash2, 
  Edit, 
  Plus, 
  Search, 
  Filter, 
  Mail, 
  Phone, 
  MapPin, 
  User, 
  CheckCircle,
  Users,
  ArrowRight,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import toast from 'react-hot-toast';

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await api.get('users/');
      setCustomers(Array.isArray(response.data) ? response.data.filter(user => user.role === 'customer') : []);
      setLoading(false);
    } catch (error) {
      toast.error('Error fetching customers');
      setLoading(false);
    }
  };

  const deleteCustomer = async (id) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        await api.delete(`users/${id}/`);
        toast.success('Customer deleted');
        fetchCustomers();
      } catch (error) {
        toast.error('Error deleting customer');
      }
    }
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
                <Users size={14} /> Global Consumer Directory
              </div>
              <h1 className="text-7xl font-black text-slate-900 tracking-tight leading-[0.9] animate-fadeIn">
                Customer <br/>
                <span className="text-blue-600 italic">Network.</span>
              </h1>
              <p className="text-xl text-slate-400 font-medium max-w-lg leading-relaxed">
                Manage your growing community of milk subscribers, track engagement, and handle identity management.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-6 w-full md:w-auto">
              <div className="relative group flex-1 md:flex-none">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-hover:text-blue-500 transition-colors" size={20} />
                <input 
                  type="text" 
                  placeholder="Search subscribers..." 
                  className="pl-16 pr-8 py-5 bg-white/80 backdrop-blur-xl border border-white rounded-[28px] text-sm font-bold focus:ring-8 focus:ring-blue-50 outline-none w-full md:w-80 transition-all shadow-premium-lg"
                />
              </div>
              <button className="btn-premium px-10 py-5 group whitespace-nowrap">
                <Plus size={22} className="group-hover:rotate-90 transition-transform duration-500" /> 
                <span>Add Subscriber</span>
              </button>
            </div>
          </div>
        </header>
        
        <div className="glass-card-premium border-none shadow-premium-lg overflow-hidden">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-slate-50 bg-slate-50/30">
                <th className="px-10 py-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Consumer Profile</th>
                <th className="px-10 py-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Contact Node</th>
                <th className="px-10 py-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Status</th>
                <th className="px-10 py-8 text-right text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan="4" className="px-10 py-40 text-center">
                  <div className="animate-pulse space-y-6">
                    <div className="w-16 h-16 bg-blue-50 rounded-[24px] mx-auto"></div>
                    <p className="text-slate-300 font-black uppercase tracking-[0.4em] text-[10px]">Loading Subscriber Data...</p>
                  </div>
                </td></tr>
              ) : customers.length === 0 ? (
                <tr><td colSpan="4" className="px-10 py-40 text-center">
                  <User size={64} className="text-slate-100 mx-auto mb-6" />
                  <p className="text-slate-400 font-black uppercase tracking-[0.3em] text-xs">No active subscribers found</p>
                </td></tr>
              ) : customers.map((customer) => (
                <tr key={customer.id} className="hover:bg-blue-50/20 transition-all group">
                  <td className="px-10 py-10 whitespace-nowrap">
                    <div className="flex items-center gap-8">
                      <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-[28px] flex items-center justify-center font-black text-2xl group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm">
                        {customer.username.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-black text-slate-900 text-xl tracking-tight mb-1">
                          {customer.first_name || customer.username} {customer.last_name}
                        </div>
                        <div className="text-[9px] text-slate-400 font-black uppercase tracking-widest flex items-center gap-2">
                          <ShieldCheck size={12} className="text-green-500" /> UID: #{customer.id}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-10 whitespace-nowrap">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm text-slate-500 font-bold">
                        <Mail size={16} className="text-blue-400" /> {customer.email}
                      </div>
                      <div className="flex items-center gap-3 text-sm text-slate-500 font-bold">
                        <Phone size={16} className="text-blue-400" /> +91 {customer.phone || '9876543210'}
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-10 whitespace-nowrap">
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-widest rounded-full border border-green-100">
                      <CheckCircle size={12} className="animate-pulse" /> Verified Active
                    </span>
                  </td>
                  <td className="px-10 py-10 whitespace-nowrap text-right">
                    <div className="flex justify-end gap-4">
                      <button className="w-12 h-12 flex items-center justify-center text-slate-300 hover:text-blue-600 hover:bg-blue-50 rounded-2xl transition-all border border-transparent hover:border-blue-100"><Edit size={20} /></button>
                      <button 
                        className="w-12 h-12 flex items-center justify-center text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-all border border-transparent hover:border-rose-100"
                        onClick={() => deleteCustomer(customer.id)}
                      >
                        <Trash2 size={20} />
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

export default AdminCustomers;
