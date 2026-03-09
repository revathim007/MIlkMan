import { useState, useEffect, useContext } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import AuthContext from '../context/AuthContext';
import { 
  ShoppingBag, 
  RefreshCw, 
  Truck, 
  CheckCircle, 
  Clock, 
  ChevronRight, 
  ShoppingCart,
  User,
  ArrowRight,
  Wallet,
  Calendar,
  Package,
  Leaf,
  Heart
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const CustomerDashboard = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [orderRes, subRes] = await Promise.all([
        api.get('orders/'),
        api.get('subscriptions/')
      ]);
      setOrders(Array.isArray(orderRes.data) ? orderRes.data.slice(0, 5) : []);
      setSubscriptions(Array.isArray(subRes.data) ? subRes.data.filter(s => s.status === 'active') : []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      pending: 'bg-yellow-50 text-yellow-600 border-yellow-100',
      packed: 'bg-blue-50 text-blue-600 border-blue-100',
      out_for_delivery: 'bg-purple-50 text-purple-600 border-purple-100',
      delivered: 'bg-green-50 text-green-600 border-green-100',
    };
    return `inline-flex items-center gap-2 px-4 py-2 text-[9px] font-black uppercase tracking-widest rounded-full border ${colors[status] || 'bg-slate-50 text-slate-400 border-slate-100'}`;
  };

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <div className="main-content flex items-center justify-center">
          <div className="text-center">
            <RefreshCw className="animate-spin text-blue-400 mb-6 mx-auto opacity-30" size={64} />
            <p className="text-slate-300 font-black uppercase tracking-[0.3em] text-xs">Synchronizing Account...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-layout bg-slate-50">
      <Sidebar />
      <div className="main-content">
        <header className="mb-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 bg-white p-10 rounded-[32px] border border-slate-100 shadow-sm">
            <div className="space-y-2">
              <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                Welcome, {user?.username || 'Nature\'s Best'}
              </h1>
              <p className="text-slate-400 font-medium">
                Manage your daily dairy subscriptions and orders.
              </p>
            </div>
            <div className="flex items-center gap-6 bg-blue-50 px-8 py-4 rounded-2xl border border-blue-100">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-md">
                <Wallet size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-0.5">Balance</p>
                <p className="text-2xl font-black text-slate-900 tracking-tighter">₹450.00</p>
              </div>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            { label: 'Active Plans', value: subscriptions.length, icon: <RefreshCw size={24} />, color: 'blue' },
            { label: 'Next Delivery', value: '05:30 AM', icon: <Truck size={24} />, color: 'green' },
            { label: 'Total Spent', value: `₹${orders.reduce((sum, o) => sum + parseFloat(o.total_amount), 0).toFixed(0)}`, icon: <ShoppingBag size={24} />, color: 'purple' }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm group hover:border-blue-200 transition-all">
              <div className="flex items-center gap-6">
                <div className={`w-14 h-14 bg-${stat.color}-50 text-${stat.color}-600 rounded-2xl flex items-center justify-center group-hover:bg-${stat.color}-600 group-hover:text-white transition-all`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                  <p className="text-3xl font-black text-slate-900 tracking-tighter">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {orders.length === 0 && subscriptions.length === 0 ? (
          <div className="bg-white p-20 rounded-[40px] text-center border border-slate-100 shadow-sm">
            <div className="max-w-md mx-auto space-y-8">
              <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner">
                <ShoppingCart size={32} />
              </div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Start Your Journey</h2>
              <p className="text-slate-400 font-medium">
                Browse our marketplace and start your first organic subscription today.
              </p>
              <button 
                onClick={() => navigate('/customer/products')}
                className="btn-premium px-10 py-4"
              >
                Go to Marketplace <ArrowRight size={20} />
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Active Subscriptions */}
            <section className="space-y-6">
              <div className="flex justify-between items-center px-4">
                <h2 className="text-xl font-black text-slate-900 flex items-center gap-3">
                  <div className="w-1.5 h-6 bg-blue-600 rounded-full"></div>
                  My Plans
                </h2>
                <Link to="/customer/subscriptions" className="text-[10px] font-black text-blue-600 hover:underline uppercase tracking-widest no-underline">View All</Link>
              </div>
              <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
                {subscriptions.length === 0 ? (
                  <div className="p-12 text-center text-slate-300 font-bold uppercase tracking-widest text-[10px]">No active plans</div>
                ) : (
                  <div className="divide-y divide-slate-50">
                    {subscriptions.map(sub => (
                      <div key={sub.id} className="p-8 flex justify-between items-center hover:bg-slate-50 transition-all group cursor-pointer" onClick={() => navigate('/customer/subscriptions')}>
                        <div className="flex items-center gap-6">
                          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                            <CheckCircle size={20} />
                          </div>
                          <div>
                            <div className="font-black text-slate-900 text-lg tracking-tight mb-0.5">{sub.product_name}</div>
                            <div className="text-[9px] text-slate-400 font-black uppercase tracking-widest">{sub.frequency} • {sub.quantity} units</div>
                          </div>
                        </div>
                        <ChevronRight size={20} className="text-slate-200 group-hover:text-blue-600 transition-all" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Recent Orders */}
            <section className="space-y-6">
              <div className="flex justify-between items-center px-4">
                <h2 className="text-xl font-black text-slate-900 flex items-center gap-3">
                  <div className="w-1.5 h-6 bg-purple-600 rounded-full"></div>
                  Recent History
                </h2>
                <Link to="/customer/orders" className="text-[10px] font-black text-purple-600 hover:underline uppercase tracking-widest no-underline">View All</Link>
              </div>
              <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
                {orders.length === 0 ? (
                  <div className="p-12 text-center text-slate-300 font-bold uppercase tracking-widest text-[10px]">No recent activity</div>
                ) : (
                  <div className="divide-y divide-slate-50">
                    {orders.map(order => (
                      <div key={order.id} className="p-8 flex justify-between items-center hover:bg-slate-50 transition-all group cursor-pointer" onClick={() => navigate('/customer/orders')}>
                        <div className="flex items-center gap-6">
                          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-all">
                            <ShoppingBag size={20} />
                          </div>
                          <div>
                            <div className="font-black text-slate-900 text-lg tracking-tight mb-0.5">Order #{order.id}</div>
                            <div className="text-[9px] text-slate-400 font-black uppercase tracking-widest">₹{order.total_amount} • {new Date(order.created_at).toLocaleDateString()}</div>
                          </div>
                        </div>
                        <span className={getStatusBadge(order.status)}>{order.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </div>
        )}
        
        {/* Quick Actions */}
        <section className="mt-20 pb-12">
          <h2 className="text-xl font-black text-slate-900 flex items-center gap-3 mb-10 px-4">
            <div className="w-1.5 h-6 bg-slate-900 rounded-full"></div>
            Quick Links
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <ShoppingBag size={24} />, label: "Marketplace", path: "/customer/products", color: "blue" },
              { icon: <RefreshCw size={24} />, label: "My Plans", path: "/customer/subscriptions", color: "indigo" },
              { icon: <User size={24} />, label: "Profile", path: "/customer/profile", color: "green" },
              { icon: <Clock size={24} />, label: "Track Orders", path: "/customer/orders", color: "yellow" }
            ].map((action, i) => (
              <button 
                key={i}
                className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:border-blue-200 hover:shadow-md transition-all text-center group"
                onClick={() => navigate(action.path)}
              >
                <div className={`w-14 h-14 bg-${action.color}-50 text-${action.color}-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                  {action.icon}
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-900 transition-colors">{action.label}</div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default CustomerDashboard;
