import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import { 
  Users, 
  ShoppingBag, 
  RefreshCw, 
  IndianRupee, 
  Truck, 
  TrendingUp, 
  ArrowUpRight, 
  BarChart3, 
  PieChart, 
  Activity,
  ArrowRight,
  TrendingDown,
  Layout,
  Package,
  FileText
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [metrics, setMetrics] = useState({
    total_customers: 0,
    total_orders: 0,
    active_subscriptions: 0,
    total_revenue: 0,
    deliveries_today: 0,
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await api.get('metrics/');
        setMetrics(response.data);
      } catch (error) {
        console.error('Error fetching metrics:', error);
      }
    };
    fetchMetrics();
  }, []);

  const cards = [
    { title: 'Active Customers', value: metrics.total_customers, icon: <Users size={36} />, color: 'blue', trend: '+12.5%', trendType: 'up' },
    { title: 'Monthly Orders', value: metrics.total_orders, icon: <ShoppingBag size={36} />, color: 'green', trend: '+8.2%', trendType: 'up' },
    { title: 'Live Subscriptions', value: metrics.active_subscriptions, icon: <RefreshCw size={36} />, color: 'purple', trend: '+5.4%', trendType: 'up' },
    { title: 'Gross Revenue', value: `₹${metrics.total_revenue}`, icon: <IndianRupee size={36} />, color: 'indigo', trend: '+18.1%', trendType: 'up' },
  ];

  const getColorClasses = (color) => {
    const classes = {
      blue: 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white',
      green: 'bg-green-50 text-green-600 group-hover:bg-green-600 group-hover:text-white',
      purple: 'bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white',
      indigo: 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white',
    };
    return classes[color] || classes.blue;
  };

  return (
    <div className="dashboard-layout bg-slate-50">
      <Sidebar />
      <div className="main-content">
        <header className="mb-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 bg-white p-10 rounded-[32px] border border-slate-100 shadow-sm">
            <div className="space-y-2">
              <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                Business Overview
              </h1>
              <p className="text-slate-400 font-medium">
                Monitor your dairy network performance and operations.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button className="bg-slate-50 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-500 border border-slate-100 hover:bg-slate-100 hover:text-slate-900 transition-all">
                <FileText size={14} className="inline mr-2" /> Report
              </button>
              <button className="btn-premium px-8 py-3 text-[10px] uppercase tracking-widest">
                <TrendingUp size={14} /> Analytics
              </button>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {cards.map((card, index) => (
            <div key={index} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm group hover:border-blue-200 transition-all">
              <div className="flex justify-between items-start mb-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${getColorClasses(card.color)}`}>
                  {card.icon}
                </div>
                <div className={`flex items-center gap-1 font-black text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-full ${card.trendType === 'up' ? 'text-green-600 bg-green-50' : 'text-rose-600 bg-rose-50'}`}>
                  {card.trend} {card.trendType === 'up' ? <ArrowUpRight size={12} /> : <TrendingDown size={12} />}
                </div>
              </div>
              <div>
                <p className="text-4xl font-black text-slate-900 mb-1 tracking-tighter">{card.value}</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{card.title}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div className="flex justify-between items-center px-4">
              <h2 className="text-xl font-black text-slate-900 flex items-center gap-3">
                <div className="w-1.5 h-6 bg-blue-600 rounded-full"></div>
                Revenue Growth
              </h2>
              <div className="flex gap-2 bg-white p-1.5 rounded-xl border border-slate-100">
                {['Daily', 'Weekly', 'Monthly'].map(period => (
                  <button key={period} className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${period === 'Weekly' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'}`}>
                    {period}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="bg-white p-12 h-[450px] flex flex-col items-center justify-center rounded-[40px] border border-slate-100 shadow-sm group relative overflow-hidden">
              <div className="relative z-10 text-center space-y-6">
                <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mx-auto group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <BarChart3 size={32} className="text-blue-500 group-hover:text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight mb-2">Growth Analytics</h3>
                  <p className="text-slate-400 font-bold uppercase text-[9px] tracking-widest">Real-time Data Processing...</p>
                </div>
              </div>
              
              {/* Simple Chart Lines */}
              <div className="absolute bottom-12 left-12 right-12 h-32 flex items-end gap-3 opacity-10">
                {[40, 70, 45, 90, 65, 80, 50, 95, 60, 85].map((h, i) => (
                  <div key={i} className="flex-1 bg-blue-600 rounded-t-lg transition-all" style={{ height: `${h}%` }}></div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="space-y-8">
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-3 px-4">
              <div className="w-1.5 h-6 bg-indigo-600 rounded-full"></div>
              Business Pulse
            </h2>
            
            <div className="bg-white p-10 space-y-8 rounded-[40px] border border-slate-100 shadow-sm">
              {[
                { icon: <Truck size={24} />, label: "Today's Deliveries", value: metrics.deliveries_today, sub: "Morning Window", color: "blue" },
                { icon: <Activity size={24} />, label: "Active Users", value: "12", sub: "Live Session", color: "purple" },
                { icon: <PieChart size={24} />, label: "Conversion", value: "64%", sub: "Order Success", color: "green" }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-6">
                    <div className={`w-14 h-14 bg-${item.color}-50 text-${item.color}-600 rounded-2xl flex items-center justify-center group-hover:bg-${item.color}-600 group-hover:text-white transition-all shadow-sm`}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="font-black text-slate-900 text-lg tracking-tight mb-0.5">{item.label}</p>
                      <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">{item.sub}</p>
                    </div>
                  </div>
                  <span className="text-3xl font-black text-slate-900 tracking-tighter">{item.value}</span>
                </div>
              ))}
              
              <div className="pt-6">
                <button 
                  onClick={() => navigate('/admin/products')}
                  className="w-full btn-premium py-5 rounded-2xl justify-center text-[10px] uppercase tracking-widest"
                >
                  <Package size={18} /> Inventory Manager
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Control Center */}
        <section className="mt-20 pb-12">
          <h2 className="text-xl font-black text-slate-900 flex items-center gap-3 mb-10 px-4">
            <div className="w-1.5 h-6 bg-slate-900 rounded-full"></div>
            Control Center
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <Users size={24} />, label: "Customers", color: "blue", path: "/admin/customers" },
              { icon: <ShoppingBag size={24} />, label: "Orders", color: "indigo", path: "/admin/orders" },
              { icon: <RefreshCw size={24} />, label: "Plans", color: "green", path: "/admin/subscriptions" },
              { icon: <TrendingUp size={24} />, label: "Live Stats", color: "yellow", path: "/admin/dashboard" }
            ].map((action, i) => (
              <button 
                key={i}
                className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm hover:border-blue-200 hover:shadow-md transition-all text-center group"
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

export default AdminDashboard;
