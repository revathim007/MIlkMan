import { useState, useEffect, useContext } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import CartContext from '../context/CartContext';
import { ShoppingCart, RefreshCw, Filter, ShoppingBag, Star, Info, Plus, Minus, Calendar, CheckCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const CustomerProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  // Subscription Modal State
  const [showSubModal, setShowSubModal] = useState(false);
  const [subData, setSubData] = useState({
    product: null,
    quantity: 1,
    frequency: 'daily',
    start_date: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        api.get('products/'),
        api.get('categories/')
      ]);
      setProducts(prodRes.data);
      setCategories(catRes.data);
      setLoading(false);
    } catch (error) {
      toast.error('Error fetching products');
      setLoading(false);
    }
  };

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category == selectedCategory);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    try {
      await api.post('subscriptions/', {
        product: subData.product.id,
        quantity: subData.quantity,
        frequency: subData.frequency,
        start_date: subData.start_date,
        status: 'active'
      });
      toast.success(`Subscribed to ${subData.product.name}`);
      setShowSubModal(false);
    } catch (error) {
      toast.error('Error creating subscription');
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
                <ShoppingBag size={14} /> Fresh Dairy Marketplace
              </div>
              <h1 className="text-7xl font-black text-slate-900 tracking-tight leading-[0.9] animate-fadeIn">
                Our <br/>
                <span className="text-blue-600 italic">Fresh Catalog.</span>
              </h1>
              <p className="text-xl text-slate-400 font-medium max-w-lg leading-relaxed">
                Premium organic milk, artisan cheese, and farm-fresh dairy delivered directly to your doorstep.
              </p>
            </div>
            
            <div className="flex items-center gap-4 bg-white/80 backdrop-blur-xl p-2 rounded-[32px] shadow-premium-lg border border-white">
              <div className="flex items-center gap-3 px-6 py-3 text-slate-300">
                <Filter size={18} />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Filter</span>
              </div>
              <select 
                className="px-8 py-4 bg-blue-50/50 text-blue-600 rounded-[24px] text-xs font-black uppercase tracking-[0.1em] outline-none border border-transparent hover:border-blue-100 transition-all cursor-pointer"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="all">All Categories</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
          </div>
        </header>

        {showSubModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-slate-900/40 backdrop-blur-md animate-fadeIn">
            <div className="bg-white rounded-[48px] p-12 w-full max-w-xl shadow-2xl relative overflow-hidden border border-white">
              <div className="flex items-center gap-8 mb-10">
                <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-[32px] flex items-center justify-center shadow-inner">
                  <RefreshCw size={36} />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">Subscription Setup</h2>
                  <p className="text-sm text-slate-400 font-bold uppercase tracking-[0.1em]">{subData.product?.name}</p>
                </div>
              </div>
              
              <form onSubmit={handleSubscribe} className="space-y-8">
                <div className="form-group">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 block">Daily Quantity</label>
                  <div className="flex items-center gap-6">
                    <button type="button" onClick={() => setSubData(s => ({...s, quantity: Math.max(1, s.quantity - 1)}))} className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center hover:bg-slate-100 transition-colors"><Minus size={24} /></button>
                    <input 
                      type="number" 
                      className="flex-1 text-center bg-slate-50 border-none rounded-2xl p-4 text-2xl font-black text-slate-900"
                      value={subData.quantity}
                      readOnly
                    />
                    <button type="button" onClick={() => setSubData(s => ({...s, quantity: s.quantity + 1}))} className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center hover:bg-slate-100 transition-colors"><Plus size={24} /></button>
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 block">Frequency</label>
                  <select 
                    className="w-full bg-slate-50 border-none rounded-2xl p-5 text-slate-900 font-bold text-lg outline-none cursor-pointer"
                    value={subData.frequency}
                    onChange={(e) => setSubData({ ...subData, frequency: e.target.value })}
                  >
                    <option value="daily">Every Day</option>
                    <option value="alternate">Alternate Days</option>
                    <option value="weekly">Weekly Cycle</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 block">Start Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                    <input 
                      type="date" 
                      className="w-full bg-slate-50 border-none rounded-2xl p-5 pl-16 text-slate-900 font-bold text-lg outline-none"
                      value={subData.start_date}
                      onChange={(e) => setSubData({ ...subData, start_date: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="flex gap-6 pt-6">
                  <button type="submit" className="flex-1 btn btn-primary py-5 text-lg">Confirm Subscription</button>
                  <button type="button" className="btn btn-secondary px-10" onClick={() => setShowSubModal(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="product-grid">
          {loading ? (
            <div className="col-span-full py-60 text-center">
              <RefreshCw className="animate-spin text-blue-400 mx-auto mb-8 opacity-40" size={56} />
              <p className="text-slate-300 font-black uppercase tracking-[0.3em] text-xs">Fetching Fresh Stock...</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="col-span-full py-40 text-center bg-white rounded-[48px] border border-gray-50 shadow-sm">
              <ShoppingBag size={80} className="text-slate-100 mx-auto mb-8" />
              <p className="text-slate-400 font-black uppercase tracking-[0.2em]">No products available in this section.</p>
            </div>
          ) : filteredProducts.map(product => (
            <div key={product.id} className="product-card group">
              <div className="product-image-container">
                <img 
                  src={product.image_url || 'https://images.unsplash.com/photo-1550583760-58688835c6e6?auto=format&fit=crop&q=80&w=800'} 
                  alt={product.name} 
                />
              </div>

              <div className="delivery-badge">
                <Clock size={12} /> 14 MINS
              </div>

              <h3 className="product-title">{product.name}</h3>
              <p className="product-quantity">500 ml</p>
              
              <div className="product-footer">
                <span className="product-price">₹{product.price}</span>
                <button 
                  className="btn-add"
                  onClick={() => addToCart(product)}
                  disabled={product.stock <= 0}
                >
                  ADD
                </button>
              </div>

              {/* Keep Subscribe hidden or accessible via hover if needed, but per requirements we focus on e-commerce style */}
              <button 
                className="absolute top-4 right-4 w-8 h-8 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-blue-600 hover:text-white transition-all"
                onClick={() => {
                  setSubData({ ...subData, product: product });
                  setShowSubModal(true);
                }}
                title="Subscribe Daily"
              >
                <RefreshCw size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerProducts;
